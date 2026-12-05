import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiArrowRight, FiLock, FiLogOut, FiUser } from 'react-icons/fi'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'

const Setting = () => {
  const { user, signout, team, project } = useAuth()
  const navigate = useNavigate()
  const currentProject = Array.isArray(project) ? project[0] : project

  const handleLogout = () => {
    signout()
    navigate(PageRoutes.LOGIN)
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <section className="mb-7">
        <p className="text-sm font-semibold text-cyan-700">Your account</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Settings</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Review your account and workspace details.</p>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-cyan-50 p-2.5 text-cyan-700"><FiUser size={20} aria-hidden="true" /></span>
            <div>
              <h2 className="font-semibold text-slate-900">Profile</h2>
              <p className="text-sm text-slate-500">The account details associated with your sign-in.</p>
            </div>
          </div>
        </div>
        <dl className="grid gap-x-8 gap-y-5 px-5 py-5 sm:grid-cols-2 sm:px-6">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Full name</dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">{user?.name || 'Not provided'}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</dt>
            <dd className="mt-1 break-all text-sm font-medium text-slate-900">{user?.email || 'Not provided'}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Account type</dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">{user?.roles || 'Not provided'}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Team</dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">{team?.name || 'No team yet'}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project</dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">{currentProject?.name || 'No project yet'}</dd>
          </div>
        </dl>
        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <Link to={PageRoutes.SUPERVISOR_PROFILE} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-800 hover:text-cyan-950 focus:outline-none focus:underline">
            View profile <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
          <span className="rounded-xl bg-amber-50 p-2.5 text-amber-700"><FiLock size={19} aria-hidden="true" /></span>
          <div>
            <h2 className="font-semibold text-slate-900">Password and security</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Password changes and recovery are not available in this app yet. Your password is never shown here.
            </p>
            <Link to={PageRoutes.FORGET} className="mt-3 inline-flex text-sm font-semibold text-cyan-800 hover:text-cyan-950 focus:outline-none focus:underline">
              Password recovery information
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-2xl border border-rose-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">Sign out</h2>
            <p className="mt-1 text-sm text-slate-600">End this session on this device.</p>
          </div>
          <button type="button" onClick={handleLogout} className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400">
            <FiLogOut aria-hidden="true" /> Log out
          </button>
        </div>
      </section>
    </main>
  )
}

export default Setting
