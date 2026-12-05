import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiFolder, FiUsers } from 'react-icons/fi'
import { PageRoutes } from '../enum/routes.enum'
import useAuth from '../hooks/useAuth'
import InviteMember from './InviteMember'
import Member from './Member'

const StudentDash = () => {
  const { user, members = [], team, project, getProject } = useAuth()
  const currentProject = Array.isArray(project) ? project[0] : project

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <section className="mb-7">
        <p className="text-sm font-semibold text-cyan-700">Student workspace</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
          Welcome{user?.name ? `, ${user.name.split(' ')[0]}` : ' back'}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Your team and project details, all in one place.</p>
      </section>

      {getProject.isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500" role="status">
          Loading your workspace…
        </div>
      ) : getProject.isError ? (
        <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6" role="alert">
          <h2 className="font-semibold text-rose-900">We couldn’t load your workspace.</h2>
          <p className="mt-1 text-sm text-rose-800">Check your connection and try again.</p>
          <button
            type="button"
            onClick={() => getProject.refetch()}
            className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-rose-800 ring-1 ring-rose-200 hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            Try again
          </button>
        </section>
      ) : (
        <>
          <section className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Project</p>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">{currentProject?.name || 'No project yet'}</h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                    {currentProject?.description || 'Create a project to give your team a shared goal.'}
                  </p>
                </div>
                <span className="rounded-xl bg-cyan-50 p-3 text-cyan-700"><FiFolder size={21} aria-hidden="true" /></span>
              </div>
              <Link
                to={PageRoutes.PROJECT}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-800 hover:text-cyan-950 focus:outline-none focus:underline"
              >
                View project <FiArrowRight aria-hidden="true" />
              </Link>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">Team</p>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">{team?.name || 'No team yet'}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {team?.description || 'Create or join a team to collaborate with other members.'}
                  </p>
                </div>
                <span className="rounded-xl bg-indigo-50 p-3 text-indigo-700"><FiUsers size={21} aria-hidden="true" /></span>
              </div>
              <Link
                to={PageRoutes.PROJECT}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-800 hover:text-cyan-950 focus:outline-none focus:underline"
              >
                Manage team <FiArrowRight aria-hidden="true" />
              </Link>
            </article>
          </section>

          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Team members</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {members.length ? `${members.length} member${members.length === 1 ? '' : 's'} in your team` : 'Your team member list will show here.'}
                </p>
              </div>
              {team?.isOwner && <InviteMember />}
            </div>
            {members.length > 0 ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {members.map((member) => (
                  <li key={member.id ?? member.email ?? member.name}>
                    <Member profile={member.profile} name={member.name} role={member.roles || member.role} email={member.email} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
                <FiUsers className="mx-auto text-slate-400" size={24} aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-slate-800">{team ? 'No other members yet' : 'Get your team started'}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {team?.isOwner ? 'Invite teammates by email to collaborate.' : team ? 'Team invitations can be sent by the team owner.' : 'Create a team or accept an invitation to get started.'}
                </p>
                {!team && (
                  <Link to={PageRoutes.PROJECT} className="mt-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800">
                    Set up your workspace
                  </Link>
                )}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  )
}

export default StudentDash
