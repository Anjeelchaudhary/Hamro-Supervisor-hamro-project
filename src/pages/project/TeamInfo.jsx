import React from 'react'
import { FiUsers } from 'react-icons/fi'

const TeamInfo = ({ team }) => (
  <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
    <div className="flex items-start gap-4">
      <span className="rounded-xl bg-indigo-50 p-3 text-indigo-700"><FiUsers size={22} aria-hidden="true" /></span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-500">Team</p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">{team?.name || 'No team yet'}</h2>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
          {team?.description || 'Your team name and description will appear here once you create or join a team.'}
        </p>
        {team?.members && (
          <p className="mt-4 text-xs font-medium text-slate-500">
            {team.members.length} team member{team.members.length === 1 ? '' : 's'}
          </p>
        )}
      </div>
    </div>
  </article>
)

export default TeamInfo
