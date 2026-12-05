import React from 'react'
import { FiLogOut } from 'react-icons/fi'
import useAuth from '../hooks/useAuth'

const StudentProfile = ({ onLogout }) => {
  const { user, team, project } = useAuth()
  const currentProject = Array.isArray(project) ? project[0] : project
  const initial = (user?.name || 'S').trim().charAt(0).toUpperCase()

  return (
    <header className="hidden items-center justify-between border-b border-slate-200 bg-white px-8 py-4 md:flex">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-800">{currentProject?.name || 'Your workspace'}</p>
        <p className="mt-0.5 truncate text-xs text-slate-500">{team?.name || 'Join or create a team to get started'}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 text-sm font-bold text-cyan-800">
          {initial}
        </div>
        <div className="max-w-56">
          <p className="truncate text-sm font-semibold text-slate-800">{user?.name || 'Student'}</p>
          <p className="truncate text-xs text-slate-500">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          aria-label="Log out"
          className="ml-2 rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <FiLogOut aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}

export default StudentProfile
