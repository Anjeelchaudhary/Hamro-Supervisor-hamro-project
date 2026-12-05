import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { FiLogOut } from 'react-icons/fi'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'
import SupervisorNav from '../../components/SupervisorNav'

const Supervisor = () => {
  const { signout, user } = useAuth()
  const navigate = useNavigate()
  const handleLogOut = () => {
    signout()
    navigate(PageRoutes.LOGIN)
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <SupervisorNav onClick={handleLogOut} />
      <div className="min-w-0 flex-1">
        <header className="hidden items-center justify-between border-b border-slate-200 bg-white px-8 py-4 md:flex">
          <div>
            <p className="text-sm font-semibold text-slate-800">Supervisor workspace</p>
            <p className="mt-0.5 text-xs text-slate-500">Plan your availability and manage your team.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-100 text-sm font-bold text-cyan-800">
              {(user?.name || 'S').trim().charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{user?.name || 'Supervisor'}</p>
              <p className="text-xs text-slate-500">{user?.email || 'Supervisor account'}</p>
            </div>
            <button
              type="button"
              onClick={handleLogOut}
              aria-label="Log out"
              className="ml-2 rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <FiLogOut aria-hidden="true" />
            </button>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  )
}

export default Supervisor