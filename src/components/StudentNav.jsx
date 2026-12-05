import React from 'react'
import { NavLink } from 'react-router-dom'
import { AiFillSetting } from 'react-icons/ai'
import { GoProject } from 'react-icons/go'
import { MdOutlineNotificationsNone } from 'react-icons/md'
import { WiTime4 } from 'react-icons/wi'
import { FiHome, FiLogOut } from 'react-icons/fi'
import { PageRoutes } from '../enum/routes.enum'

const links = [
  { to: PageRoutes.STUDENT, label: 'Home', icon: FiHome, end: true },
  { to: PageRoutes.STUDENT_PROJECT, label: 'Project', icon: GoProject },
  { to: PageRoutes.STUDENT_NOTIFICATION, label: 'Notifications', shortLabel: 'Alerts', icon: MdOutlineNotificationsNone },
  { to: PageRoutes.STUDENT_SETTING, label: 'Settings', icon: AiFillSetting },
  { to: PageRoutes.STUDENT_FREETIME, label: 'Availability', shortLabel: 'Time', icon: WiTime4 },
]

const StudentNav = ({ onClick }) => (
  <aside className="shrink-0 border-b border-slate-800 bg-slate-950 text-white md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r">
    <div className="flex items-center justify-between gap-3 px-4 py-3 md:block md:px-5 md:py-7">
      <div className="flex min-w-0 items-center gap-3 md:mb-8">
        <img src="/hamro.png" alt="" className="h-10 w-10 rounded-xl object-cover md:h-12 md:w-12" />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold tracking-wide">Hamro Supervisor</p>
          <p className="mt-0.5 text-xs text-slate-400">Student workspace</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClick}
        aria-label="Log out"
        className="rounded-lg p-2 text-slate-300 transition hover:bg-rose-400/10 hover:text-rose-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 md:hidden"
      >
        <FiLogOut size={20} aria-hidden="true" />
      </button>
    </div>
    <nav aria-label="Student navigation" className="grid grid-cols-5 gap-1 px-2 pb-3 md:block md:space-y-1 md:px-4 md:pb-0">
      {links.map(({ to, label, shortLabel, icon: Icon, end }) => (
        <NavLink
          key={label}
          to={to}
          end={end}
          className={({ isActive }) => `flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-[10px] font-medium leading-tight transition md:flex-row md:justify-start md:gap-3 md:px-3 md:py-3 md:text-sm ${
            isActive
              ? 'bg-cyan-400/15 text-cyan-200'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Icon size={19} aria-hidden="true" />
          <span className="truncate">{shortLabel || label}</span>
        </NavLink>
      ))}
      <button
        type="button"
        onClick={onClick}
        className="mt-5 hidden w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-slate-300 transition hover:bg-rose-400/10 hover:text-rose-200 focus:outline-none focus:ring-2 focus:ring-cyan-400 md:flex"
      >
        <FiLogOut size={18} aria-hidden="true" />
        Log out
      </button>
    </nav>
  </aside>
)

export default StudentNav
