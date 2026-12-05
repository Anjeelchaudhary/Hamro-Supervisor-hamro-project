import React, { useState } from 'react'
import { FiEdit2, FiFolder, FiSave, FiTrash2, FiX } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import { apiClient } from '../../api'

const ProjectInfo = ({ project, canManage = false, onChanged }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [form, setForm] = useState({ name: project?.name || '', description: project?.description || '' })

  const handleEdit = () => {
    setForm({ name: project.name, description: project.description })
    setIsEditing(true)
  }

  const handleSave = async (event) => {
    event.preventDefault()
    const name = form.name.trim()
    const description = form.description.trim()
    if (!name || !description || isSaving) {
      if (!name || !description) toast.error('Enter a project name and description.')
      return
    }

    setIsSaving(true)
    try {
      const response = await apiClient.patch(`/project/${encodeURIComponent(project.id)}`, { name, description })
      toast.success(response.data?.message || 'Project updated')
      setIsEditing(false)
      const refreshedWorkspace = await onChanged()
      if (refreshedWorkspace?.isError) {
        console.error('Project was updated but workspace refresh failed', refreshedWorkspace.error)
        toast.error('Project updated, but the latest details could not be loaded. Refresh the page.')
      }
    } catch (error) {
      console.error('Unable to update project', error)
      toast.error(error.response?.data?.message || 'Project update failed. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (isSaving || !window.confirm(`Delete "${project.name}"? This cannot be undone.`)) return
    setIsSaving(true)
    try {
      const response = await apiClient.delete(`/project/${encodeURIComponent(project.id)}`)
      toast.success(response.data?.message || 'Project deleted')
      const refreshedWorkspace = await onChanged()
      if (refreshedWorkspace?.isError) {
        console.error('Project was deleted but workspace refresh failed', refreshedWorkspace.error)
        toast.error('Project deleted, but the latest workspace details could not be loaded. Refresh the page.')
      }
    } catch (error) {
      console.error('Unable to delete project', error)
      toast.error(error.response?.data?.message || 'Project deletion failed. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-cyan-50 p-3 text-cyan-700"><FiFolder size={22} aria-hidden="true" /></span>
            <div>
              <p className="text-sm font-medium text-slate-500">Edit project</p>
              <h2 className="text-lg font-bold text-slate-900">Update project details</h2>
            </div>
          </div>
          <label className="block text-sm font-medium text-slate-700">
            Project name
            <input required maxLength={160} value={form.name} onChange={(event) => setForm((previous) => ({ ...previous, name: event.target.value }))} className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Description
            <textarea required maxLength={4000} rows={4} value={form.description} onChange={(event) => setForm((previous) => ({ ...previous, description: event.target.value }))} className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100" />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={isSaving} className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-60">
              <FiSave aria-hidden="true" /> {isSaving ? 'Saving…' : 'Save changes'}
            </button>
            <button type="button" disabled={isSaving} onClick={() => setIsEditing(false)} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500">
              <FiX aria-hidden="true" /> Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-4">
            <span className="shrink-0 rounded-xl bg-cyan-50 p-3 text-cyan-700"><FiFolder size={22} aria-hidden="true" /></span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-500">Project</p>
              <h2 className="mt-1 break-words text-xl font-bold text-slate-900">{project?.name}</h2>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">{project?.description}</p>
            </div>
          </div>
          {canManage && (
            <div className="flex shrink-0 gap-1">
              <button type="button" onClick={handleEdit} aria-label={`Edit ${project.name}`} title="Edit project" className="rounded-lg p-2 text-slate-500 hover:bg-cyan-50 hover:text-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                <FiEdit2 aria-hidden="true" />
              </button>
              <button type="button" onClick={handleDelete} aria-label={`Delete ${project.name}`} title="Delete project" className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-400">
                <FiTrash2 aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  )
}

export default ProjectInfo
