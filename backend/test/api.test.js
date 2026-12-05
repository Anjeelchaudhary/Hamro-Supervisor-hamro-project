import assert from 'node:assert/strict'
import { after, before, beforeEach, test } from 'node:test'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import request from 'supertest'
import { MongoMemoryServer } from 'mongodb-memory-server'
import { createApp } from '../src/app.js'
import { connectDatabase } from '../src/config/database.js'
import { User } from '../src/models/User.js'
import { Team } from '../src/models/Team.js'
import { Project } from '../src/models/Project.js'
import { Schedule } from '../src/models/Schedule.js'
import { Invitation } from '../src/models/Invitation.js'
import { Booking } from '../src/models/Booking.js'

const jwtSecret = 'test-secret-with-more-than-thirty-two-characters'
const config = {
  jwtSecret,
  jwtExpiresIn: '1h',
  frontendOrigins: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  smtp: { from: 'test@example.invalid' },
  smtpConfigured: true,
  invitationTtlHours: 72,
}

let mongo
let app
let sentMail
let mailer

before(async () => {
  mongo = await MongoMemoryServer.create()
  await connectDatabase(mongo.getUri())
})

beforeEach(async () => {
  await Promise.all([
    User.deleteMany({}),
    Team.deleteMany({}),
    Project.deleteMany({}),
    Schedule.deleteMany({}),
    Invitation.deleteMany({}),
    Booking.deleteMany({}),
  ])
  sentMail = []
  mailer = { sendMail: async (message) => { sentMail.push(message); return { messageId: 'test' } } }
  app = createApp({ config, mailer })
})

after(async () => {
  await mongoose.disconnect()
  await mongo.stop()
})

async function register(email, roles = 'Student') {
  const response = await request(app).post('/register').send({
    name: email.split('@')[0],
    email,
    password: 'correct horse battery staple',
    roles,
  })
  assert.equal(response.status, 201, JSON.stringify(response.body))
  return response.body
}

const auth = (token) => ({ Authorization: `Bearer ${token}` })

test('health reports MongoDB readiness', async () => {
  const response = await request(app).get('/health')
  assert.equal(response.status, 200)
  assert.deepEqual(response.body, { status: 'ok', database: 'connected' })
})

test('registration normalizes email, hashes password, preserves role, and blocks invalid and duplicate accounts', async () => {
  const response = await request(app).post('/register').send({
    name: 'Ada Example',
    email: 'ADA@example.com',
    password: 'long-password-123',
    roles: 'Admin',
  })
  assert.equal(response.status, 201)
  assert.deepEqual(Object.keys(response.body).sort(), ['message', 'token', 'user'])
  assert.equal(response.body.user.email, 'ada@example.com')
  assert.equal(response.body.user.roles, 'Admin')
  assert.equal('passwordHash' in response.body.user, false)
  const stored = await User.findOne({ email: 'ada@example.com' }).select('+passwordHash')
  assert.notEqual(stored.passwordHash, 'long-password-123')
  assert.match(stored.passwordHash, /^\$2/)

  const duplicate = await request(app).post('/register').send({
    name: 'Ada',
    email: 'ada@example.com',
    password: 'long-password-123',
    roles: 'Student',
  })
  assert.equal(duplicate.status, 409)

  const invalid = await request(app).post('/register').send({
    name: 'A',
    email: 'not-an-email',
    password: 'short',
    roles: 'Root',
  })
  assert.equal(invalid.status, 400)
})

test('login accepts normalized email and rejects bad passwords', async () => {
  await register('login@example.com')
  const success = await request(app).post('/user/login').send({
    email: 'LOGIN@example.com',
    password: 'correct horse battery staple',
  })
  assert.equal(success.status, 200)
  assert.ok(success.body.token)
  assert.equal(success.body.user.email, 'login@example.com')

  const badPassword = await request(app).post('/user/login').send({
    email: 'login@example.com',
    password: 'incorrect',
  })
  assert.equal(badPassword.status, 401)
})

test('password reset request and confirmation change the password once', async () => {
  await register('reset@example.com')
  const requested = await request(app).post('/password/reset/request')
    .set('Origin', 'http://127.0.0.1:5173')
    .send({ email: 'RESET@example.com' })
  assert.equal(requested.status, 200)
  assert.equal(sentMail.length, 1)
  const resetUrl = new URL(sentMail[0].text.match(/(http:\/\/\S+)/)[1])
  const token = resetUrl.searchParams.get('token')
  const email = resetUrl.searchParams.get('email')
  const confirmed = await request(app).post('/password/reset/confirm')
    .send({ email, token, password: 'new-correct-password' })
  assert.equal(confirmed.status, 200)
  const login = await request(app).post('/user/login')
    .send({ email, password: 'new-correct-password' })
  assert.equal(login.status, 200)
  const replay = await request(app).post('/password/reset/confirm')
    .send({ email, token, password: 'another-password' })
  assert.equal(replay.status, 400)
})

test('teams cannot double-book the same supervisor availability', async () => {
  const supervisor = await register('supervisor-booking@example.com', 'Supervisor')
  const firstOwner = await register('first-team@example.com', 'Student')
  const secondOwner = await register('second-team@example.com', 'Student')
  const firstTeam = await request(app).post('/team/register').set(auth(firstOwner.token))
    .send({ name: 'First Team', description: '' })
  const secondTeam = await request(app).post('/team/register').set(auth(secondOwner.token))
    .send({ name: 'Second Team', description: '' })
  assert.equal(firstTeam.status, 201)
  assert.equal(secondTeam.status, 201)
  const availability = await request(app).post('/schedule/create').set(auth(supervisor.token))
    .send({ date: '2027-01-10', time: { from: '10:00', to: '11:00' } })
  assert.equal(availability.status, 201)
  const scheduleId = availability.body.schedule.id
  const firstBooking = await request(app).post('/booking/create').set(auth(firstOwner.token))
    .send({ scheduleId })
  assert.equal(firstBooking.status, 201)
  const replay = await request(app).post('/booking/create').set(auth(firstOwner.token))
    .send({ scheduleId })
  assert.equal(replay.status, 409)
  const secondBooking = await request(app).post('/booking/create').set(auth(secondOwner.token))
    .send({ scheduleId })
  assert.equal(secondBooking.status, 409)
})

test('admin can list, change roles, and delete student or supervisor accounts', async () => {
  const admin = await register('booking-admin@example.com', 'Admin')
  const student = await register('managed-student@example.com', 'Student')
  const listed = await request(app).get('/admin/users').set(auth(admin.token))
  assert.equal(listed.status, 200)
  assert.ok(listed.body.users.some((account) => account.id === student.user.id))
  const promoted = await request(app).patch(`/admin/users/${student.user.id}`).set(auth(admin.token))
    .send({ roles: 'Supervisor' })
  assert.equal(promoted.status, 200)
  assert.equal(promoted.body.user.roles, 'Supervisor')
  const deleted = await request(app).delete(`/admin/users/${student.user.id}`).set(auth(admin.token))
  assert.equal(deleted.status, 200)
  assert.equal(await User.findById(student.user.id), null)
  const forbidden = await request(app).get('/admin/users').set(auth(student.token))
  assert.equal(forbidden.status, 403)
})

test('protected routes reject absent, malformed, and expired JWTs', async () => {
  const absent = await request(app).get('/user/getTeam')
  assert.equal(absent.status, 401)
  const malformed = await request(app).get('/user/getTeam').set(auth('not-a-jwt'))
  assert.equal(malformed.status, 401)
  const expired = jwt.sign({}, jwtSecret, { subject: '507f1f77bcf86cd799439011', expiresIn: -1 })
  const expiredResponse = await request(app).get('/user/getTeam').set(auth(expired))
  assert.equal(expiredResponse.status, 401)
})

test('team, project, and schedule data stay scoped to the owner', async () => {
  const owner = await register('owner@example.com', 'Admin')
  const other = await register('other@example.com')
  const createdTeam = await request(app).post('/team/register')
    .set(auth(owner.token)).send({ name: 'Team One', description: 'Description' })
  assert.equal(createdTeam.status, 201)

  const project = await request(app).post('/project/create')
    .set(auth(owner.token)).send({ name: 'Project One', description: 'A project' })
  assert.equal(project.status, 201)

  const teamData = await request(app).get('/user/getTeam').set(auth(owner.token))
  assert.equal(teamData.body.team.name, 'Team One')
  assert.equal(teamData.body.team.isOwner, true)
  assert.equal(teamData.body.project[0].name, 'Project One')
  assert.equal(teamData.body.team.members[0].email, 'owner@example.com')

  const otherData = await request(app).get('/user/getTeam').set(auth(other.token))
  assert.deepEqual(otherData.body, { team: null, project: [] })
  const forbiddenWrite = await request(app).post('/project/create')
    .set(auth(other.token)).send({ name: 'Not owned', description: 'No team' })
  assert.equal(forbiddenWrite.status, 404)

  const schedule = await request(app).post('/schedule/create').set(auth(owner.token)).send({
    date: '2026-11-04',
    time: { from: '09:00', to: '10:00' },
  })
  assert.equal(schedule.status, 201)
  const ownerSchedules = await request(app).get('/schedule/getSchedule').set(auth(owner.token))
  assert.equal(ownerSchedules.body.length, 1)
  const otherSchedules = await request(app).get('/schedule/getSchedule').set(auth(other.token))
  assert.deepEqual(otherSchedules.body, [])
})

test('an account cannot create a second team', async () => {
  const owner = await register('single-team@example.com')
  const first = await request(app).post('/team/register')
    .set(auth(owner.token)).send({ name: 'Only Team', description: '' })
  assert.equal(first.status, 201)
  const second = await request(app).post('/team/register')
    .set(auth(owner.token)).send({ name: 'Second Team', description: '' })
  assert.equal(second.status, 409)
})

test('missing team/project records and invalid schedule windows return explicit errors', async () => {
  const user = await register('schedule@example.com', 'Supervisor')
  const missingProjectTeam = await request(app).post('/project/create').set(auth(user.token))
    .send({ name: 'Project', description: 'Description' })
  assert.equal(missingProjectTeam.status, 404)

  for (const payload of [
    { date: 'not-a-date', time: { from: '09:00', to: '10:00' } },
    { date: '2026-11-04', time: { from: '10:00', to: '09:00' } },
    { date: '2026-11-04', time: { from: '09:00', to: '09:00' } },
    { date: '2026-11-04', time: { from: '25:00', to: '26:00' } },
  ]) {
    const response = await request(app).post('/schedule/create').set(auth(user.token)).send(payload)
    assert.equal(response.status, 400)
  }
})

test('invitation is emailed, accepted by the invited account, and cannot be replayed', async () => {
  const owner = await register('inviter@example.com', 'Admin')
  const invitee = await register('invitee@example.com')
  const createdTeam = await request(app).post('/team/register').set(auth(owner.token))
    .send({ name: 'Invite Team', description: '' })
  const invitation = await request(app).post('/email/invite').set(auth(owner.token))
    .send({ email: 'INVITEE@example.com', role: 'Student' })
  assert.equal(invitation.status, 201)
  assert.equal(sentMail.length, 1)
  const inviteUrl = new URL(sentMail[0].text.match(/Accept: (\S+)/)[1])
  const teamId = inviteUrl.searchParams.get('team')
  const token = inviteUrl.searchParams.get('user')
  assert.equal(teamId, createdTeam.body.team.id)

  const accepted = await request(app).post('/email/invite/response').set(auth(invitee.token)).send({
    team: teamId, status: 'accept', user: token,
  })
  assert.equal(accepted.status, 200)
  const inviteeTeamData = await request(app).get('/user/getTeam').set(auth(invitee.token))
  assert.equal(inviteeTeamData.body.team.isOwner, false)
  const team = await Team.findById(teamId).populate('members.user')
  assert.ok(team.members.some((member) => member.user.email === 'invitee@example.com'))

  const replay = await request(app).post('/email/invite/response').set(auth(invitee.token)).send({
    team: teamId, status: 'accept', user: token,
  })
  assert.equal(replay.status, 409)
})

test('team owner can generate a shareable invitation link without SMTP', async () => {
  const owner = await register('link-owner@example.com')
  const invitee = await register('link-invitee@example.com')
  const createdTeam = await request(app).post('/team/register').set(auth(owner.token))
    .send({ name: 'Link Team', description: '' })
  app = createApp({ config: { ...config, smtpConfigured: false }, mailer: null })

  const linkResponse = await request(app).post('/email/invite').set(auth(owner.token))
    .set('Origin', 'http://127.0.0.1:5173')
    .send({ email: 'link-invitee@example.com', role: 'Student', delivery: 'link' })
  assert.equal(linkResponse.status, 201)
  assert.equal(sentMail.length, 0)
  const inviteUrl = new URL(linkResponse.body.invitationUrl)
  assert.equal(inviteUrl.origin, 'http://127.0.0.1:5173')
  assert.equal(inviteUrl.searchParams.get('team'), createdTeam.body.team.id)
  assert.equal(inviteUrl.searchParams.get('status'), 'accept')

  const accepted = await request(app).post('/email/invite/response').set(auth(invitee.token)).send({
    team: inviteUrl.searchParams.get('team'),
    status: 'accept',
    user: inviteUrl.searchParams.get('user'),
  })
  assert.equal(accepted.status, 200)
  const team = await Team.findById(createdTeam.body.team.id).populate('members.user')
  assert.ok(team.members.some((member) => member.user.email === 'link-invitee@example.com'))
})

test('team members can be added by invitation, and authorized users can manage projects', async () => {
  const owner = await register('crud-owner@example.com', 'Student')
  const member = await register('crud-member@example.com')
  const teamResponse = await request(app).post('/team/register').set(auth(owner.token))
    .send({ name: 'CRUD Team', description: '' })
  const projectResponse = await request(app).post('/project/create').set(auth(owner.token))
    .send({ name: 'Initial project', description: 'Initial description' })
  assert.equal(projectResponse.status, 201)
  const projectId = projectResponse.body.project.id

  const invitation = await request(app).post('/email/invite').set(auth(owner.token))
    .send({ email: 'crud-member@example.com', role: 'Student', delivery: 'link' })
  const inviteUrl = new URL(invitation.body.invitationUrl)
  const accepted = await request(app).post('/email/invite/response').set(auth(member.token)).send({
    team: teamResponse.body.team.id,
    status: 'accept',
    user: inviteUrl.searchParams.get('user'),
  })
  assert.equal(accepted.status, 200)

  const teamData = await request(app).get('/user/getTeam').set(auth(member.token))
  assert.equal(teamData.body.team.isOwner, false)
  assert.equal(teamData.body.team.members.length, 2)
  assert.equal(teamData.body.team.members.find((user) => user.email === 'crud-owner@example.com').isOwner, true)
  assert.equal(teamData.body.project[0].canManage, false)
  const ownerWorkspace = await request(app).get('/user/getTeam').set(auth(owner.token))
  assert.equal(ownerWorkspace.body.project[0].canManage, true)

  const update = await request(app).patch(`/project/${projectId}`).set(auth(member.token))
    .send({ name: 'Updated project', description: 'Updated description' })
  assert.equal(update.status, 403)

  const ownerUpdate = await request(app).patch(`/project/${projectId}`).set(auth(owner.token))
    .send({ name: 'Updated project', description: 'Updated description' })
  assert.equal(ownerUpdate.status, 200)
  assert.equal(ownerUpdate.body.project.name, 'Updated project')

  const newProject = await request(app).post('/project/create').set(auth(member.token))
    .send({ name: 'Member project', description: 'Created by a team member' })
  assert.equal(newProject.status, 201)
  const memberUpdate = await request(app).patch(`/project/${newProject.body.project.id}`).set(auth(member.token))
    .send({ name: 'Member project edited', description: 'Edited by its creator' })
  assert.equal(memberUpdate.status, 200)

  const forbiddenRemoval = await request(app).delete(`/team/members/${member.user.id}`).set(auth(member.token))
  assert.equal(forbiddenRemoval.status, 404)
  const removed = await request(app).delete(`/team/members/${member.user.id}`).set(auth(owner.token))
  assert.equal(removed.status, 200)
  assert.deepEqual((await request(app).get('/user/getTeam').set(auth(member.token))).body, { team: null, project: [] })

  const forbiddenDelete = await request(app).delete(`/project/${projectId}`).set(auth(member.token))
  assert.equal(forbiddenDelete.status, 403)
  const deleted = await request(app).delete(`/project/${projectId}`).set(auth(owner.token))
  assert.equal(deleted.status, 200)
  const notFound = await request(app).delete(`/project/${projectId}`).set(auth(owner.token))
  assert.equal(notFound.status, 404)
})

test('invitation expiry, wrong invitee, and SMTP failure are explicit', async () => {
  const owner = await register('owner-invite@example.com', 'Admin')
  const invitee = await register('recipient@example.com')
  const stranger = await register('stranger@example.com')
  const teamResponse = await request(app).post('/team/register').set(auth(owner.token))
    .send({ name: 'Invite Expiry', description: '' })
  await request(app).post('/email/invite').set(auth(owner.token))
    .send({ email: 'recipient@example.com', role: 'Supervisor' })
  const token = new URL(sentMail[0].text.match(/Accept: (\S+)/)[1]).searchParams.get('user')
  const teamId = teamResponse.body.team.id
  const wrongUser = await request(app).post('/email/invite/response').set(auth(stranger.token))
    .send({ team: teamId, status: 'accept', user: token })
  assert.equal(wrongUser.status, 403)

  const digest = (await import('node:crypto')).createHash('sha256').update(token).digest('hex')
  await Invitation.updateOne({ tokenHash: digest }, { $set: { expiresAt: new Date(Date.now() - 1000) } })
  const expired = await request(app).post('/email/invite/response').set(auth(invitee.token))
    .send({ team: teamId, status: 'accept', user: token })
  assert.equal(expired.status, 410)

  app = createApp({ config, mailer: { sendMail: async () => { throw new Error('SMTP down') } } })
  const failedMail = await request(app).post('/email/invite').set(auth(owner.token))
    .send({ email: 'recipient@example.com', role: 'Supervisor' })
  assert.equal(failedMail.status, 503)
  assert.equal(await Invitation.countDocuments({}), 1)
})

test('unknown paths and malformed identifiers respond with JSON errors', async () => {
  const user = await register('unknown@example.com')
  const unknown = await request(app).get('/not-a-route')
  assert.equal(unknown.status, 404)
  assert.deepEqual(unknown.body, { message: 'Route not found' })
  const badTeam = await request(app).post('/email/invite/response').set(auth(user.token))
    .send({ team: 'bad-id', status: 'accept', user: 'a'.repeat(64) })
  assert.equal(badTeam.status, 400)
})
