import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiMail, FiUser } from 'react-icons/fi'
import { PageRoutes } from '../enum/routes.enum'
import useAuth from '../hooks/useAuth'

const SupervisorProfile = () => {
  const { user, team, project } = useAuth()
  const currentProject = Array.isArray(project) ? project[0] : project
  const initial = (user?.name || 'U').trim().charAt(0).toUpperCase()

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <Link to={PageRoutes.HOME} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-cyan-800 focus:outline-none focus:underline">
        <FiArrowLeft aria-hidden="true" /> Back to workspace
      </Link>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-950 px-6 py-8 text-white sm:px-8">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-300 text-2xl font-bold text-slate-950">
              {initial}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-cyan-200">Account profile</p>
              <h1 className="mt-1 truncate text-2xl font-bold">{user?.name || 'Your profile'}</h1>
              <p className="mt-1 text-sm text-slate-300">{user?.roles || 'Member'}</p>
            </div>
          </div>
        </div>
        <div className="px-6 py-6 sm:px-8">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Account details</h2>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <FiUser className="mt-0.5 text-slate-400" aria-hidden="true" />
              <div><dt className="text-xs font-medium text-slate-500">Name</dt><dd className="mt-1 text-sm font-semibold text-slate-900">{user?.name || 'Not provided'}</dd></div>
            </div>
            <div className="flex items-start gap-3">
              <FiMail className="mt-0.5 text-slate-400" aria-hidden="true" />
              <div><dt className="text-xs font-medium text-slate-500">Email</dt><dd className="mt-1 break-all text-sm font-semibold text-slate-900">{user?.email || 'Not provided'}</dd></div>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Team</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">{team?.name || 'No team yet'}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Project</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">{currentProject?.name || 'No project yet'}</dd>
            </div>
          </dl>
          <p className="mt-6 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
            Profile details are currently read-only. Contact your workspace administrator if your account information needs to be changed.
          </p>
          <Link to={PageRoutes.SETTING} className="mt-5 inline-flex text-sm font-semibold text-cyan-800 hover:text-cyan-950 focus:outline-none focus:underline">
            Open account settings
          </Link>
        </div>
      </section>
    </main>
  )
}

export default SupervisorProfile
