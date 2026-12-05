import React, { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { project_register, team_register } from '../../api'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'

const Info = () => {
  const navigate = useNavigate()
  const { team, project, getProject } = useAuth()
  const currentProject = Array.isArray(project) ? project[0] : project
  const [values, setValues] = useState({
    teamName: '',
    teamDescription: '',
    projectName: '',
    projectDescription: '',
  })

  const teamMutation = useMutation(['team-register'], team_register)
  const projectMutation = useMutation(['project-register'], project_register)
  const isSaving = teamMutation.isLoading || projectMutation.isLoading

  const updateValue = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSaving) return

    const teamName = values.teamName.trim()
    const projectName = values.projectName.trim()
    const projectDescription = values.projectDescription.trim()
    if (!team && !teamName) {
      toast.error('Enter a team name.')
      return
    }
    if (!currentProject && (!projectName || !projectDescription)) {
      toast.error('Enter a project name and description.')
      return
    }

    let createdTeam = false
    let createdProject = false
    try {
      if (!team) {
        await teamMutation.mutateAsync({
          name: teamName,
          description: values.teamDescription.trim(),
        })
        createdTeam = true
      }
      if (!currentProject) {
        await projectMutation.mutateAsync({
          name: projectName,
          description: projectDescription,
        })
        createdProject = true
      }
      const refreshedWorkspace = await getProject.refetch()
      if (refreshedWorkspace.isError) {
        console.error('Workspace was created but could not be refreshed', refreshedWorkspace.error)
        toast.error('Workspace setup was saved, but the latest details could not be loaded. Refresh the page to continue.')
        return
      }
      toast.success('Workspace setup complete.')
      navigate(PageRoutes.PROJECT)
    } catch (error) {
      console.error('Workspace setup failed', error)
      if (createdTeam || createdProject) {
        const refreshedWorkspace = await getProject.refetch()
        if (refreshedWorkspace.isError) {
          console.error('Unable to refresh partially created workspace', refreshedWorkspace.error)
          toast.error('Some workspace details were saved, but they could not be refreshed. Reload the page before trying again.')
          return
        }
      }
      toast.error(error.response?.data?.message || 'Workspace setup failed. Please try again.')
    }
  }

  if (getProject.isLoading) {
    return <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600" role="status">Loading your workspace…</section>
  }

  if (getProject.isError) {
    return (
      <section className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 p-5" role="alert">
        <h2 className="font-semibold text-rose-900">Workspace setup couldn’t load</h2>
        <p className="mt-1 text-sm text-rose-800">Try again before creating your team or project.</p>
        <button type="button" onClick={() => getProject.refetch()} className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-rose-800 ring-1 ring-rose-200">
          Try again
        </button>
      </section>
    )
  }

  if (team && currentProject) {
    return (
      <section className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        <h2 className="font-semibold text-emerald-950">Your workspace is already set up</h2>
        <p className="mt-1 text-sm text-emerald-900">You already have a team and project. You can review them in your workspace.</p>
        <button type="button" onClick={() => navigate(PageRoutes.PROJECT)} className="mt-4 rounded-lg bg-emerald-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
          View workspace
        </button>
      </section>
    )
  }

  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <p className="text-sm font-semibold text-cyan-700">Workspace setup</p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">Create your workspace</h2>
        <p className="mt-1 text-sm text-slate-500">A team is created first, followed by its project.</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
        {!team && (
          <fieldset className="space-y-4 rounded-xl border border-slate-200 p-4">
            <legend className="px-1 text-sm font-semibold text-slate-800">Team details</legend>
            <label className="block text-sm font-medium text-slate-700">
              Team name <span className="text-rose-600" aria-hidden="true">*</span>
              <input name="teamName" required maxLength={120} value={values.teamName} onChange={updateValue} autoComplete="organization" placeholder="e.g. Design team" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Team description <span className="text-xs font-normal text-slate-500">(optional)</span>
              <textarea name="teamDescription" maxLength={2000} rows={3} value={values.teamDescription} onChange={updateValue} placeholder="What is your team working on?" className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
            </label>
          </fieldset>
        )}
        {!currentProject && (
          <fieldset className="space-y-4 rounded-xl border border-slate-200 p-4">
            <legend className="px-1 text-sm font-semibold text-slate-800">Project details</legend>
            <label className="block text-sm font-medium text-slate-700">
              Project name <span className="text-rose-600" aria-hidden="true">*</span>
              <input name="projectName" required maxLength={160} value={values.projectName} onChange={updateValue} placeholder="e.g. Community garden app" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Project description <span className="text-rose-600" aria-hidden="true">*</span>
              <textarea name="projectDescription" required maxLength={4000} rows={4} value={values.projectDescription} onChange={updateValue} placeholder="What problem does this project solve?" className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
            </label>
          </fieldset>
        )}
        <button type="submit" disabled={isSaving} className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60">
          {isSaving ? 'Creating workspace…' : 'Create workspace'}
        </button>
      </form>
    </section>
  )
}

export default Info
