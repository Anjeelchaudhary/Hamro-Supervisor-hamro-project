import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { toast } from 'react-hot-toast'
import { FiLogOut, FiShield, FiTrash2, FiUsers } from 'react-icons/fi'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'
import { apiClient } from '../../api'

const Admin = () => {
  const navigate = useNavigate()
  const { signout, user } = useAuth()
  const [savingId, setSavingId] = useState('')
  const usersQuery = useQuery(['admin-users'], () => apiClient.get('/admin/users'))
  const users = usersQuery.data?.data?.users || []

  const handleLogOut = () => {
    signout()
    navigate(PageRoutes.LOGIN)
  }

  const handleRoleChange = async (id, roles) => {
    setSavingId(id)
    try {
      await apiClient.patch(`/admin/users/${encodeURIComponent(id)}`, { roles })
      toast.success('User role updated')
      await usersQuery.refetch()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update this user')
    } finally {
      setSavingId('')
    }
  }

  const handleDelete = async (account) => {
    if (!window.confirm(`Delete ${account.name} (${account.email})? This cannot be undone.`)) return
    setSavingId(account.id)
    try {
      await apiClient.delete(`/admin/users/${encodeURIComponent(account.id)}`)
      toast.success('User deleted')
      await usersQuery.refetch()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete this user')
    } finally {
      setSavingId('')
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <img src="/hamro.png" alt="Hamro Supervisor" className="h-11 w-11 rounded-xl object-cover" />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">Hamro Supervisor</p>
              <p className="text-xs font-medium text-slate-500">Administration</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">{user?.name || 'Administrator'}</p>
              <p className="text-xs text-slate-500">Admin account</p>
            </div>
            <button type="button" aria-label="Log out" onClick={handleLogOut} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2">
              <FiLogOut aria-hidden="true" /><span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <section className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">
            <FiShield aria-hidden="true" /> Admin workspace
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Administration</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Manage the platform’s teams, projects, and supervisor assignments.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3"><span className="rounded-xl bg-indigo-50 p-3 text-indigo-700"><FiUsers size={21} /></span><div><h2 className="font-bold text-slate-900">Users</h2><p className="text-sm text-slate-500">Manage student and supervisor accounts.</p></div></div>
            <button type="button" onClick={() => usersQuery.refetch()} className="text-sm font-semibold text-cyan-800">Refresh</button>
          </div>
          {usersQuery.isLoading ? (
            <p className="p-6 text-sm text-slate-500">Loading users…</p>
          ) : usersQuery.isError ? (
            <p className="p-6 text-sm text-rose-700">Could not load users.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead><tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-500"><th className="px-5 py-3 sm:px-6">Name</th><th className="px-5 py-3">Email</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Action</th></tr></thead>
                <tbody>
                  {users.map((account) => (
                    <tr key={account.id} className="border-b border-slate-100 last:border-0">
                      <td className="px-5 py-4 text-sm font-semibold text-slate-900 sm:px-6">{account.name}</td>
                      <td className="px-5 py-4 text-sm text-slate-600">{account.email}</td>
                      <td className="px-5 py-4"><select aria-label={`Role for ${account.name}`} value={account.roles} disabled={savingId === account.id} onChange={(event) => handleRoleChange(account.id, event.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm"><option>Student</option><option>Supervisor</option><option>Admin</option></select></td>
                      <td className="px-5 py-4"><button type="button" aria-label={`Delete ${account.name}`} disabled={savingId === account.id || account.id === user?.id} onClick={() => handleDelete(account)} className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 disabled:opacity-40"><FiTrash2 /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Admin
