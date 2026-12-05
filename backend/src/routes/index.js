import { randomBytes, createHash } from 'node:crypto'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import express from 'express'
import rateLimit from 'express-rate-limit'
import { User } from '../models/User.js'
import { Team } from '../models/Team.js'
import { Project } from '../models/Project.js'
import { Schedule } from '../models/Schedule.js'
import { Invitation } from '../models/Invitation.js'
import { Booking } from '../models/Booking.js'
import { createAuthMiddleware } from '../middleware/auth.js'
import { AppError, asyncHandler } from '../utils/errors.js'
import { normalizeEmail, requireObjectId, requireString, ROLES } from '../utils/validation.js'

const publicUser = (user) => ({
  id: user.id || String(user._id),
  name: user.name,
  email: user.email,
  roles: user.roles,
  profile: user.profile || '',
})

const asObjectId = (id) => String(id)

function isValidScheduleDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value)) return false
  const date = new Date(value)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value.slice(0, 10)
}

export function createRouter({ config, mailer }) {
  const router = express.Router()
  const authenticate = createAuthMiddleware(config.jwtSecret)
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { message: 'Too many authentication attempts; try again later' },
  })

  router.post('/register', authLimiter, asyncHandler(async (req, res) => {
    const name = requireString(req.body?.name, 'Name', { max: 120 })
    const email = normalizeEmail(req.body?.email)
    if (typeof req.body?.password !== 'string' || req.body.password.length < 8 || Buffer.byteLength(req.body.password) > 72) {
      throw new AppError(400, 'Password must be at least 8 characters and no more than 72 bytes')
    }
    if (!ROLES.includes(req.body?.roles)) throw new AppError(400, 'Role must be Admin, Supervisor, or Student')
    const passwordHash = await bcrypt.hash(req.body.password, 12)
    const user = await User.create({ name, email, passwordHash, roles: req.body.roles })
    const token = jwt.sign({}, config.jwtSecret, { subject: asObjectId(user._id), expiresIn: config.jwtExpiresIn })
    res.status(201).json({ message: 'Account created successfully', token, user: publicUser(user) })
  }))

  router.post('/user/login', authLimiter, asyncHandler(async (req, res) => {
    const email = normalizeEmail(req.body?.email)
    if (typeof req.body?.password !== 'string' || !req.body.password) {
      throw new AppError(400, 'Password is required')
    }
    const user = await User.findOne({ email }).select('+passwordHash')
    if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
      throw new AppError(401, 'Invalid email or password')
    }
    const token = jwt.sign({}, config.jwtSecret, { subject: asObjectId(user._id), expiresIn: config.jwtExpiresIn })
    res.json({ message: 'Login successful', token, user: publicUser(user) })
  }))

  router.post('/password/reset/request', authLimiter, asyncHandler(async (req, res) => {
    const email = normalizeEmail(req.body?.email)
    const user = await User.findOne({ email }).select('+resetPasswordTokenHash +resetPasswordExpiresAt')
    if (user) {
      if (!config.smtpConfigured || !mailer) {
        throw new AppError(503, 'Password reset email is not configured')
      }
      const rawToken = randomBytes(32).toString('hex')
      user.resetPasswordTokenHash = createHash('sha256').update(rawToken).digest('hex')
      user.resetPasswordExpiresAt = new Date(Date.now() + 60 * 60 * 1000)
      await user.save()
      const requestOrigin = req.get('origin')
      const base = (config.frontendOrigins.includes(requestOrigin) ? requestOrigin : config.frontendOrigins[0]).replace(/\/$/, '')
      const resetUrl = `${base}/forget?token=${encodeURIComponent(rawToken)}&email=${encodeURIComponent(email)}`
      try {
        await mailer.sendMail({
          from: config.smtp.from,
          to: email,
          subject: 'Reset your Hamro Supervisor password',
          text: `Reset your password: ${resetUrl}\nThis link expires in 60 minutes.`,
        })
      } catch {
        user.resetPasswordTokenHash = undefined
        user.resetPasswordExpiresAt = undefined
        await user.save()
        throw new AppError(503, 'Unable to send password reset email right now')
      }
    }
    res.json({ message: 'If an account exists for this email, a password reset link has been sent' })
  }))

  router.post('/password/reset/confirm', authLimiter, asyncHandler(async (req, res) => {
    const email = normalizeEmail(req.body?.email)
    const token = requireString(req.body?.token, 'Reset token', { max: 128, min: 32 })
    if (typeof req.body?.password !== 'string' || req.body.password.length < 8 || Buffer.byteLength(req.body.password) > 72) {
      throw new AppError(400, 'Password must be at least 8 characters and no more than 72 bytes')
    }
    const tokenHash = createHash('sha256').update(token).digest('hex')
    const user = await User.findOne({
      email,
      resetPasswordTokenHash: tokenHash,
      resetPasswordExpiresAt: { $gt: new Date() },
    }).select('+passwordHash +resetPasswordTokenHash +resetPasswordExpiresAt')
    if (!user) throw new AppError(400, 'Password reset link is invalid or has expired')
    user.passwordHash = await bcrypt.hash(req.body.password, 12)
    user.resetPasswordTokenHash = undefined
    user.resetPasswordExpiresAt = undefined
    await user.save()
    res.json({ message: 'Password reset successfully' })
  }))

  router.get('/user/getTeam', authenticate, asyncHandler(async (req, res) => {
    const team = await Team.findOne({ 'members.user': req.auth.userId })
      .sort({ createdAt: 1 })
      .populate('members.user', 'name email roles profile')
    if (!team) return res.json({ team: null, project: [] })
    const projects = await Project.find({ team: team._id }).sort({ createdAt: 1 }).lean()
    const teamData = {
      id: asObjectId(team._id),
      name: team.name,
      description: team.description,
      isOwner: asObjectId(team.owner) === String(req.auth.userId),
      members: team.members.map(({ user, role }) => ({
        id: asObjectId(user._id),
        name: user.name,
        email: user.email,
        roles: role,
        isOwner: asObjectId(user._id) === asObjectId(team.owner),
      })),
    }
    res.json({
      team: teamData,
      project: projects.map((project) => ({
        id: asObjectId(project._id),
        name: project.name,
        description: project.description,
        team: asObjectId(project.team),
        canManage: team.members.some(({ user }) => asObjectId(user?._id || user) === String(req.auth.userId))
          && (asObjectId(project.owner) === String(req.auth.userId)
            || asObjectId(team.owner) === String(req.auth.userId)),
      })),
    })
  }))

  router.post('/team/register', authenticate, asyncHandler(async (req, res) => {
    const name = requireString(req.body?.name, 'Team name', { max: 120 })
    const description = req.body?.description === undefined
      ? ''
      : requireString(req.body.description, 'Description', { max: 2000, min: 0 })
    const user = await User.findById(req.auth.userId)
    if (!user) throw new AppError(401, 'User account no longer exists')
    const existingTeam = await Team.findOne({ 'members.user': user._id }).sort({ createdAt: 1 })
    if (existingTeam) throw new AppError(409, 'Your account already belongs to a team')
    const team = await Team.create({
      name,
      description,
      owner: user._id,
      members: [{ user: user._id, role: user.roles }],
    })
    res.status(201).json({ message: 'Team registered successfully', team: { id: asObjectId(team._id), name: team.name } })
  }))

  router.delete('/team/members/:memberId', authenticate, asyncHandler(async (req, res) => {
    const memberId = requireObjectId(req.params.memberId, 'Member')
    const team = await Team.findOne({ owner: req.auth.userId })
    if (!team) throw new AppError(404, 'Team not found')
    if (asObjectId(team.owner) === memberId) throw new AppError(400, 'The team owner cannot be removed')

    const result = await Team.updateOne(
      { _id: team._id, 'members.user': memberId },
      { $pull: { members: { user: memberId } } },
    )
    if (!result.matchedCount) throw new AppError(404, 'Team member not found')
    res.json({ message: 'Team member removed successfully' })
  }))

  router.post('/project/create', authenticate, asyncHandler(async (req, res) => {
    const name = requireString(req.body?.name, 'Project name', { max: 160 })
    const description = requireString(req.body?.description, 'Project description', { max: 4000 })
    const team = await Team.findOne({ 'members.user': req.auth.userId }).sort({ createdAt: 1 })
    if (!team) throw new AppError(404, 'Create a team before adding a project')
    const project = await Project.create({ name, description, team: team._id, owner: req.auth.userId })
    res.status(201).json({
      message: 'Project created successfully',
      project: { id: asObjectId(project._id), name: project.name, description: project.description, canManage: true },
    })
  }))

  router.patch('/project/:projectId', authenticate, asyncHandler(async (req, res) => {
    const projectId = requireObjectId(req.params.projectId, 'Project')
    const name = requireString(req.body?.name, 'Project name', { max: 160 })
    const description = requireString(req.body?.description, 'Project description', { max: 4000 })
    const project = await Project.findById(projectId)
    if (!project) throw new AppError(404, 'Project not found')
    const team = await Team.findById(project.team)
    const isTeamMember = team?.members.some(({ user }) => asObjectId(user?._id || user) === String(req.auth.userId))
    const canManage = isTeamMember && (
      asObjectId(project.owner) === String(req.auth.userId)
      || asObjectId(team.owner) === String(req.auth.userId)
    )
    if (!canManage) throw new AppError(403, 'Only the project owner or team owner can update this project')

    project.name = name
    project.description = description
    await project.save()
    res.json({
      message: 'Project updated successfully',
      project: {
        id: asObjectId(project._id),
        name: project.name,
        description: project.description,
        team: asObjectId(project.team),
        canManage: true,
      },
    })
  }))

  router.delete('/project/:projectId', authenticate, asyncHandler(async (req, res) => {
    const projectId = requireObjectId(req.params.projectId, 'Project')
    const project = await Project.findById(projectId)
    if (!project) throw new AppError(404, 'Project not found')
    const team = await Team.findById(project.team)
    const isTeamMember = team?.members.some(({ user }) => asObjectId(user?._id || user) === String(req.auth.userId))
    const canManage = isTeamMember && (
      asObjectId(project.owner) === String(req.auth.userId)
      || asObjectId(team.owner) === String(req.auth.userId)
    )
    if (!canManage) throw new AppError(403, 'Only the project owner or team owner can delete this project')

    await project.deleteOne()
    res.json({ message: 'Project deleted successfully' })
  }))

  router.get('/schedule/getSchedule', authenticate, asyncHandler(async (req, res) => {
    const schedules = await Schedule.find({ user: req.auth.userId }).sort({ date: 1 }).lean()
    res.json(schedules.map((schedule) => ({
      id: asObjectId(schedule._id),
      date: schedule.date,
      time: schedule.time,
    })))
  }))

  router.post('/schedule/create', authenticate, asyncHandler(async (req, res) => {
    const currentUser = await User.findById(req.auth.userId)
    if (!currentUser || !['Supervisor', 'Admin'].includes(currentUser.roles)) {
      throw new AppError(403, 'Only supervisors and admins can publish availability')
    }
    const { date, time } = req.body || {}
    if (!isValidScheduleDate(date)) throw new AppError(400, 'Date must be a valid ISO date')
    if (!time || typeof time !== 'object' || Array.isArray(time)) throw new AppError(400, 'Time must include from and to values')
    const from = requireString(time.from, 'Start time', { max: 5 })
    const to = requireString(time.to, 'End time', { max: 5 })
    const clockPattern = /^([01]\d|2[0-3]):[0-5]\d$/
    if (!clockPattern.test(from) || !clockPattern.test(to) || from >= to) {
      throw new AppError(400, 'Schedule must have a valid time window with the end after the start')
    }
    const schedule = await Schedule.create({ user: req.auth.userId, date: new Date(date), time: { from, to } })
    res.status(201).json({
      message: 'Schedule saved successfully',
      schedule: { id: asObjectId(schedule._id), date: schedule.date, time: schedule.time },
    })
  }))

  router.get('/schedule/available', authenticate, asyncHandler(async (req, res) => {
    const supervisors = await User.find({ roles: 'Supervisor' }).sort({ name: 1 }).lean()
    const schedules = await Schedule.find({ user: { $in: supervisors.map((user) => user._id) } }).sort({ date: 1 }).lean()
    const confirmedBookings = await Booking.find({
      schedule: { $in: schedules.map((schedule) => schedule._id) },
      status: 'confirmed',
    }).lean()
    const bookedScheduleIds = new Set(confirmedBookings.map((booking) => asObjectId(booking.schedule)))
    res.json({
      supervisors: supervisors.map((supervisor) => ({
        id: asObjectId(supervisor._id),
        name: supervisor.name,
        email: supervisor.email,
        schedules: schedules
          .filter((schedule) => asObjectId(schedule.user) === asObjectId(supervisor._id))
          .map((schedule) => ({
            id: asObjectId(schedule._id),
            date: schedule.date,
            time: schedule.time,
            isBooked: bookedScheduleIds.has(asObjectId(schedule._id)),
          })),
      })),
    })
  }))

  router.post('/booking/create', authenticate, asyncHandler(async (req, res) => {
    const scheduleId = requireObjectId(req.body?.scheduleId, 'Schedule')
    const schedule = await Schedule.findById(scheduleId)
    if (!schedule) throw new AppError(404, 'Availability slot not found')
    const supervisor = await User.findById(schedule.user)
    if (!supervisor || supervisor.roles !== 'Supervisor') throw new AppError(400, 'This availability belongs to an invalid supervisor')
    const team = await Team.findOne({ 'members.user': req.auth.userId }).sort({ createdAt: 1 })
    if (!team) throw new AppError(404, 'Join or create a team before booking availability')
    const duplicate = await Booking.findOne({ team: team._id, schedule: schedule._id, status: 'confirmed' })
    if (duplicate) throw new AppError(409, 'Your team already booked this availability slot')
    try {
      const booking = await Booking.create({
        supervisor: supervisor._id,
        team: team._id,
        schedule: schedule._id,
        bookedBy: req.auth.userId,
      })
      res.status(201).json({
        message: 'Supervisor availability booked successfully',
        booking: {
          id: asObjectId(booking._id),
          supervisor: { id: asObjectId(supervisor._id), name: supervisor.name },
          date: schedule.date,
          time: schedule.time,
        },
      })
    } catch (error) {
      if (error?.code === 11000) throw new AppError(409, 'This availability slot was just booked by another team')
      throw error
    }
  }))

  router.get('/booking/team', authenticate, asyncHandler(async (req, res) => {
    const team = await Team.findOne({ 'members.user': req.auth.userId }).sort({ createdAt: 1 })
    if (!team) return res.json({ bookings: [] })
    const bookings = await Booking.find({ team: team._id, status: 'confirmed' })
      .populate('supervisor', 'name email')
      .populate('schedule')
      .sort({ createdAt: -1 })
      .lean()
    res.json({
      bookings: bookings.map((booking) => ({
        id: asObjectId(booking._id),
        supervisor: { id: asObjectId(booking.supervisor._id), name: booking.supervisor.name, email: booking.supervisor.email },
        date: booking.schedule?.date,
        time: booking.schedule?.time,
      })),
    })
  }))

  router.delete('/booking/:bookingId', authenticate, asyncHandler(async (req, res) => {
    const bookingId = requireObjectId(req.params.bookingId, 'Booking')
    const team = await Team.findOne({ owner: req.auth.userId })
    if (!team) throw new AppError(404, 'Team not found')
    const booking = await Booking.findOne({ _id: bookingId, team: team._id, status: 'confirmed' })
    if (!booking) throw new AppError(404, 'Booking not found')
    booking.status = 'cancelled'
    await booking.save()
    res.json({ message: 'Booking cancelled successfully' })
  }))

  const requireAdmin = asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.auth.userId)
    if (!user || user.roles !== 'Admin') throw new AppError(403, 'Admin access required')
    return next()
  })

  router.get('/admin/users', authenticate, requireAdmin, asyncHandler(async (_req, res) => {
    const users = await User.find({}).sort({ createdAt: -1 }).lean()
    res.json({
      users: users.map((user) => ({
        id: asObjectId(user._id),
        name: user.name,
        email: user.email,
        roles: user.roles,
        profile: user.profile || '',
      })),
    })
  }))

  router.patch('/admin/users/:userId', authenticate, requireAdmin, asyncHandler(async (req, res) => {
    const userId = requireObjectId(req.params.userId, 'User')
    const user = await User.findById(userId)
    if (!user) throw new AppError(404, 'User not found')
    if (req.body?.name !== undefined) user.name = requireString(req.body.name, 'Name', { max: 120 })
    if (req.body?.roles !== undefined) {
      if (!ROLES.includes(req.body.roles)) throw new AppError(400, 'Role must be Admin, Supervisor, or Student')
      user.roles = req.body.roles
    }
    await user.save()
    res.json({ message: 'User updated successfully', user: publicUser(user) })
  }))

  router.delete('/admin/users/:userId', authenticate, requireAdmin, asyncHandler(async (req, res) => {
    const userId = requireObjectId(req.params.userId, 'User')
    if (String(req.auth.userId) === userId) throw new AppError(400, 'An admin cannot delete their own account')
    const user = await User.findById(userId)
    if (!user) throw new AppError(404, 'User not found')
    const ownedTeams = await Team.find({ owner: user._id }).select('_id')
    const ownedTeamIds = ownedTeams.map((team) => team._id)
    await Promise.all([
      Team.updateMany({}, { $pull: { members: { user: user._id } } }),
      ownedTeamIds.length ? Team.deleteMany({ _id: { $in: ownedTeamIds } }) : Promise.resolve(),
      ownedTeamIds.length ? Project.deleteMany({ team: { $in: ownedTeamIds } }) : Promise.resolve(),
      Schedule.deleteMany({ user: user._id }),
      Booking.deleteMany({ $or: [{ supervisor: user._id }, { bookedBy: user._id }] }),
    ])
    await user.deleteOne()
    res.json({ message: 'User deleted successfully' })
  }))

  router.post('/email/invite', authenticate, asyncHandler(async (req, res) => {
    const email = normalizeEmail(req.body?.email)
    const role = req.body?.role
    const delivery = req.body?.delivery || 'email'
    if (!ROLES.includes(role)) throw new AppError(400, 'Role must be Admin, Supervisor, or Student')
    if (!['email', 'link'].includes(delivery)) throw new AppError(400, 'Delivery must be email or link')
    if (delivery === 'email' && (!config.smtpConfigured || !mailer)) {
      throw new AppError(503, 'Email service is not configured')
    }
    const team = await Team.findOne({ owner: req.auth.userId }).sort({ createdAt: 1 })
    if (!team) throw new AppError(404, 'Create a team before inviting members')
    const rawToken = randomBytes(32).toString('hex')
    const tokenHash = createHash('sha256').update(rawToken).digest('hex')
    const expiresAt = new Date(Date.now() + config.invitationTtlHours * 60 * 60 * 1000)
    const invitation = await Invitation.create({
      team: team._id,
      email,
      role,
      invitedBy: req.auth.userId,
      tokenHash,
      expiresAt,
    })
    const requestOrigin = req.get('origin')
    const base = (config.frontendOrigins.includes(requestOrigin) ? requestOrigin : config.frontendOrigins[0]).replace(/\/$/, '')
    const inviteUrl = `${base}/invite?team=${team.id}&status=accept&user=${encodeURIComponent(rawToken)}`
    if (delivery === 'link') {
      return res.status(201).json({
        message: 'Invitation link created successfully',
        invitationUrl: inviteUrl,
        expiresAt,
      })
    }
    const declineUrl = `${base}/invite?team=${team.id}&status=decline&user=${encodeURIComponent(rawToken)}`
    try {
      await mailer.sendMail({
        from: config.smtp.from,
        to: email,
        subject: `Invitation to join ${team.name}`,
        text: `You have been invited to join ${team.name} as ${role}.\nAccept: ${inviteUrl}\nDecline: ${declineUrl}`,
      })
    } catch {
      await Invitation.deleteOne({ _id: invitation._id })
      throw new AppError(503, 'Unable to send invitation email right now')
    }
    res.status(201).json({ message: 'Invitation sent successfully' })
  }))

  router.post('/email/invite/response', authenticate, asyncHandler(async (req, res) => {
    const teamId = requireObjectId(req.body?.team, 'Team')
    const token = requireString(req.body?.user, 'Invitation token', { max: 128, min: 32 })
    const responseStatus = req.body?.status
    const status = responseStatus === 'accept' ? 'accepted' : responseStatus === 'decline' ? 'declined' : responseStatus
    if (!['accepted', 'declined'].includes(status)) throw new AppError(400, 'Status must be accept or decline')
    const tokenHash = createHash('sha256').update(token).digest('hex')
    const invitation = await Invitation.findOne({ tokenHash, team: teamId }).select('+tokenHash')
    if (!invitation) throw new AppError(404, 'Invitation not found')
    if (invitation.expiresAt <= new Date()) throw new AppError(410, 'Invitation has expired')
    if (invitation.status !== 'pending') throw new AppError(409, 'Invitation has already been used')
    const user = await User.findById(req.auth.userId)
    if (!user || user.email !== invitation.email) throw new AppError(403, 'This invitation belongs to a different email address')
    const updated = await Invitation.findOneAndUpdate(
      { _id: invitation._id, status: 'pending', expiresAt: { $gt: new Date() } },
      { $set: { status } },
      { new: true },
    )
    if (!updated) throw new AppError(409, 'Invitation has expired or has already been used')
    if (status === 'accepted') {
      await Team.updateOne(
        { _id: teamId, 'members.user': { $ne: user._id } },
        { $push: { members: { user: user._id, role: invitation.role } } },
      )
    }
    res.json({ message: `Invitation ${status}`, status })
  }))

  return router
}
