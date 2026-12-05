import React from 'react'
import { FiUsers } from 'react-icons/fi'
import useAuth from '../hooks/useAuth'

const FriendsActive = () => {
  const { members = [], getProject } = useAuth()

  if (getProject.isLoading) {
    return <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-500" role="status">Loading team members…</section>
  }

  if (getProject.isError) {
    return <section className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800" role="alert">Team members couldn’t be loaded. Try refreshing the page.</section>
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-700"><FiUsers size={20} aria-hidden="true" /></span>
        <div>
          <h2 className="font-semibold text-slate-900">Team members</h2>
          <p className="text-sm text-slate-500">{members.length} member{members.length === 1 ? '' : 's'}</p>
        </div>
      </div>
      {members.length ? (
        <ul className="mt-4 divide-y divide-slate-100">
          {members.map((member, index) => (
            <li key={member.id ?? member.email ?? `${member.name}-${index}`} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">{member.name || member.email || 'Team member'}</p>
                {member.email && <p className="truncate text-xs text-slate-500">{member.email}</p>}
              </div>
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{member.roles || member.role || 'Member'}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
          No team members to show yet. Create a team or accept an invitation to get started.
        </p>
      )}
    </section>
  )
}

export default FriendsActive
