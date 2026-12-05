import React from 'react'

const Member = ({ profile, name, role, email }) => (
  <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
    {profile ? (
      <img src={profile} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
    ) : (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-sm font-bold text-cyan-800">
        {(name || '?').trim().charAt(0).toUpperCase()}
      </span>
    )}
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-slate-900">{name || 'Team member'}</p>
      <p className="truncate text-xs text-slate-500">{role || 'Member'}{email ? ` · ${email}` : ''}</p>
    </div>
  </div>
)

export default Member
