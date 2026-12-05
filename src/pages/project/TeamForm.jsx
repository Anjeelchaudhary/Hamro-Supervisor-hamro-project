import React, { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { apiClient, team_register } from '../../api'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'

const TeamForm = () => {
  const navigate = useNavigate()
  const { getProject } = useAuth()
  const [team, setTeam] = useState({ name: '', description: '' })
  const [inviteEmail, setInviteEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const mutation = useMutation(['team-register'], team_register)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting || mutation.isLoading) return
    const data = { name: team.name.trim(), description: team.description.trim() }
    if (!data.name) {
      toast.error('Enter a team name.')
      return
    }

    setIsSubmitting(true)
    try {
      try {
        const response = await mutation.mutateAsync(data)
        toast.success(response.data?.message || 'Team created')
      } catch (error) {
        console.error('Team registration failed', error)
        toast.error(error.response?.data?.message || 'Team creation failed. Please try again.')
        return
      }

      const email = inviteEmail.trim().toLowerCase()
      if (email) {
        try {
          const response = await apiClient.post('/email/invite', { email, role: 'Student' })
          toast.success(response.data?.message || 'Invitation sent')
        } catch (error) {
          console.error('Unable to send team invitation after team creation', error)
          const serverMessage = error.response?.data?.message
          const message = error.response?.status === 503
            ? serverMessage === 'Email service is not configured'
              ? 'Team created, but email is not configured on the backend. Set up SMTP and a verified sender address.'
              : 'Team created, but email delivery failed. Check the SMTP credentials and verify the configured sender address.'
            : serverMessage || 'The team was created, but the invitation could not be sent. You can retry from your workspace.'
          toast.error(message)
        }
      }

      try {
        const refreshedWorkspace = await getProject.refetch()
        if (refreshedWorkspace.isError) {
          console.error('Team was created but the workspace could not be refreshed', refreshedWorkspace.error)
          toast.error('Your team was created, but its details could not be loaded. Refresh the page to continue.')
        }
      } catch (error) {
        console.error('Team was created but the workspace could not be refreshed', error)
        toast.error('Your team was created, but its details could not be loaded. Refresh the page to continue.')
      }
      navigate(PageRoutes.PROJECT)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <p className="text-sm font-semibold text-cyan-700">Workspace setup</p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">Create your team</h2>
        <p className="mt-1 text-sm text-slate-500">Give your team a name and optionally invite a student by email.</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          Team name <span className="text-rose-600" aria-hidden="true">*</span>
          <input
            name="name"
            required
            maxLength={120}
            autoComplete="organization"
            value={team.name}
            onChange={(event) => setTeam((previous) => ({ ...previous, name: event.target.value }))}
            placeholder="e.g. Design team"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Description <span className="text-xs font-normal text-slate-500">(optional)</span>
          <textarea
            name="description"
            maxLength={2000}
            rows={4}
            value={team.description}
            onChange={(event) => setTeam((previous) => ({ ...previous, description: event.target.value }))}
            placeholder="What is your team working on?"
            className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Invite a student <span className="text-xs font-normal text-slate-500">(optional)</span>
          <input
            type="email"
            autoComplete="email"
            value={inviteEmail}
            onChange={(event) => setInviteEmail(event.target.value)}
            placeholder="teammate@example.com"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
          <span className="mt-1 block text-xs font-normal leading-5 text-slate-500">
            We’ll create your team first, then email an invitation link. Email delivery requires the backend mail service to be configured.
          </span>
        </label>
        <div className="flex flex-wrap gap-3 pt-1">
          <button type="submit" disabled={isSubmitting || mutation.isLoading} className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60">
            {isSubmitting || mutation.isLoading ? 'Creating team…' : inviteEmail.trim() ? 'Create team & invite student' : 'Create team'}
          </button>
          <Link to={PageRoutes.PROJECT} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  )
}

export default TeamForm
