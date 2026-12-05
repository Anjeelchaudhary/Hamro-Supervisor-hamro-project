import React, { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { project_register } from '../../api'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'

const ProjectForm = () => {
  const navigate = useNavigate()
  const { getProject, team } = useAuth()
  const [project, setProject] = useState({ name: '', description: '' })
  const mutation = useMutation(['project-register'], project_register, {
    onSuccess: async (response) => {
      toast.success(response.data?.message || 'Project created')
      await getProject.refetch()
      navigate(PageRoutes.PROJECT)
    },
    onError: (error) => {
      console.error('Project registration failed', error)
      toast.error(error.response?.data?.message || 'Project creation failed. Please try again.')
    },
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    if (mutation.isLoading) return
    const data = { name: project.name.trim(), description: project.description.trim() }
    if (!data.name || !data.description) {
      toast.error('Enter a project name and description.')
      return
    }
    mutation.mutate(data)
  }

  if (!team) {
    return (
      <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-950">
        <h2 className="font-semibold">Create a team first</h2>
        <p className="mt-1 text-sm">Projects are attached to a team. Set up your team before creating a project.</p>
        <Link to={PageRoutes.TEAM_FORM} className="mt-4 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-amber-950 ring-1 ring-amber-200 hover:bg-amber-100">
          Create a team
        </Link>
      </section>
    )
  }

  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <p className="text-sm font-semibold text-cyan-700">Workspace setup</p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">Add a project</h2>
        <p className="mt-1 text-sm text-slate-500">Describe the work your team plans to complete.</p>
      </div>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          Project name <span className="text-rose-600" aria-hidden="true">*</span>
          <input
            type="text"
            name="name"
            required
            maxLength={160}
            value={project.name}
            onChange={(event) => setProject((previous) => ({ ...previous, name: event.target.value }))}
            placeholder="e.g. Community garden app"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Project description <span className="text-rose-600" aria-hidden="true">*</span>
          <textarea
            name="description"
            required
            maxLength={4000}
            rows={5}
            value={project.description}
            onChange={(event) => setProject((previous) => ({ ...previous, description: event.target.value }))}
            placeholder="What problem does this project solve?"
            className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
        </label>
        <div className="flex flex-wrap gap-3 pt-1">
          <button type="submit" disabled={mutation.isLoading} className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60">
            {mutation.isLoading ? 'Creating project…' : 'Create project'}
          </button>
          <Link to={PageRoutes.PROJECT} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  )
}

export default ProjectForm
