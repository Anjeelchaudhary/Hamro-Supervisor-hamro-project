import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import { FiArrowRight, FiFolder, FiTrash2, FiUserPlus, FiUsers } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import { apiClient } from '../../api'
import Member from '../../components/Member'
import InviteMember from '../../components/InviteMember'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'
import ProjectInfo from './ProjectInfo'
import TeamInfo from './TeamInfo'

const Project = () => {
  const { team, project, getProject } = useAuth()
  const projects = Array.isArray(project) ? project : project ? [project] : []

  const handleRemoveMember = async (member) => {
    if (!window.confirm(`Remove ${member.name || member.email} from this team?`)) return
    try {
      await apiClient.delete(`/team/members/${encodeURIComponent(member.id)}`)
      const refreshedWorkspace = await getProject.refetch()
      if (refreshedWorkspace.isError) {
        console.error('Team member was removed but workspace refresh failed', refreshedWorkspace.error)
        toast.error('Member removed, but the updated team could not be loaded. Refresh the page.')
        return
      }
      toast.success('Team member removed')
    } catch (error) {
      console.error('Unable to remove team member', error)
      toast.error(error.response?.data?.message || 'Could not remove team member. Please try again.')
    }
  }

  if (getProject.isLoading) {
    return <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" role="status">Loading your workspace…</main>
  }

  if (getProject.isError) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6">
          <h1 className="font-semibold text-rose-900">Your workspace couldn’t be loaded</h1>
          <p className="mt-1 text-sm text-rose-800">Check your connection, then try again.</p>
          <button type="button" onClick={() => getProject.refetch()} className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-rose-800 ring-1 ring-rose-200">
            Try again
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <section className="mb-7">
        <p className="text-sm font-semibold text-cyan-700">Workspace</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Team &amp; project</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Invite teammates, manage membership, and keep your team projects up to date.</p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <TeamInfo team={team} />
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-indigo-50 p-3 text-indigo-700"><FiUsers size={22} aria-hidden="true" /></span>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Team members</h2>
                <p className="mt-1 text-sm text-slate-500">{team?.members?.length || 0} member{team?.members?.length === 1 ? '' : 's'}</p>
              </div>
            </div>
            {team?.isOwner && <InviteMember />}
          </div>
          {team?.members?.length ? (
            <ul className="mt-5 space-y-2">
              {team.members.map((member, index) => {
                const isOwner = member.isOwner
                return (
                  <li key={member.id || member.email || `${member.name}-${index}`} className="flex items-center gap-2">
                    <div className="min-w-0 flex-1">
                      <Member profile={member.profile} name={member.name} role={member.roles || member.role} email={member.email} />
                    </div>
                    {team.isOwner && !isOwner && (
                      <button type="button" onClick={() => handleRemoveMember(member)} aria-label={`Remove ${member.name || member.email}`} title="Remove from team" className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-400">
                        <FiTrash2 aria-hidden="true" />
                      </button>
                    )}
                    {isOwner && <span className="shrink-0 text-xs font-medium text-slate-500">Owner</span>}
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
              No team members have joined yet. {team?.isOwner ? 'Invite a teammate and have them accept their invitation.' : 'Ask the team owner to send you an invitation.'}
            </div>
          )}
        </section>
      </div>

      <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">Projects</h2>
            <p className="mt-1 text-sm text-slate-500">Create projects for your team, or edit and remove the ones you manage.</p>
          </div>
          {team && (
            <Link to={PageRoutes.PROJECT_FORM} className="inline-flex w-fit items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2">
              <FiFolder aria-hidden="true" /> Add project <FiArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
        {projects.length ? (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {projects.map((item) => (
              <ProjectInfo
                key={item.id}
                project={item}
                canManage={Boolean(item.canManage || team?.isOwner)}
                onChanged={() => getProject.refetch()}
              />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
            <FiFolder className="mx-auto text-slate-400" size={24} aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-slate-800">{team ? 'No projects yet' : 'Create a team first'}</p>
            <p className="mt-1 text-sm text-slate-500">{team ? 'Add your first project to start organizing your team’s work.' : 'Projects belong to a team. Create or join one to get started.'}</p>
            {team && (
              <Link to={PageRoutes.PROJECT_FORM} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800">
                Add your first project <FiArrowRight aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </section>

      {!team && (
        <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-semibold text-amber-950">Set up a team</h2>
          <p className="mt-1 text-sm text-amber-900">Create a team before inviting teammates or adding projects.</p>
          <Link to={PageRoutes.TEAM_FORM} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-900 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-950">
            <FiUserPlus aria-hidden="true" /> Create a team <FiArrowRight aria-hidden="true" />
          </Link>
        </section>
      )}

      <Outlet />
    </main>
  )
}

export default Project
