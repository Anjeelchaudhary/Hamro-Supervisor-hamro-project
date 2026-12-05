import React, { useState } from 'react'
import { FiUserPlus, FiX } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import { apiClient } from '../api'

const InviteMember = () => {
  const [isInviteOpen, setIsInviteOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Student')
  const [isSending, setIsSending] = useState(false)
  const [inviteError, setInviteError] = useState('')
  const [invitationUrl, setInvitationUrl] = useState('')
  const [invitationExpiresAt, setInvitationExpiresAt] = useState('')
  const [isCreatingLink, setIsCreatingLink] = useState(false)

  const getNormalizedEmail = () => {
    const normalizedEmail = email.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      toast.error('Enter a valid email address.')
      return null
    }
    return normalizedEmail
  }

  const handleInvite = async (event) => {
    event.preventDefault()
    const normalizedEmail = getNormalizedEmail()
    if (!normalizedEmail) return

    setIsSending(true)
    setInviteError('')
    setInvitationUrl('')
    setInvitationExpiresAt('')
    try {
      const response = await apiClient.post('/email/invite', { email: normalizedEmail, role })
      toast.success(response.data?.message || 'Invitation sent')
      setEmail('')
      setIsInviteOpen(false)
    } catch (error) {
      console.error('Unable to send team invitation', error)
      const serverMessage = error.response?.data?.message
      const message = error.response?.status === 503
        ? serverMessage === 'Email service is not configured'
          ? 'Email delivery is not configured on the backend. Set up SMTP and a verified sender address.'
          : 'Email delivery failed. Check the SMTP credentials and verify the configured sender address.'
        : serverMessage || 'Unable to send invitation. Check your connection and try again.'
      setInviteError(message)
      toast.error(message)
    } finally {
      setIsSending(false)
    }
  }

  const handleCreateLink = async () => {
    const normalizedEmail = getNormalizedEmail()
    if (!normalizedEmail) return

    setIsCreatingLink(true)
    setInviteError('')
    setInvitationUrl('')
    setInvitationExpiresAt('')
    try {
      const response = await apiClient.post('/email/invite', {
        email: normalizedEmail,
        role,
        delivery: 'link',
      })
      setInvitationUrl(response.data.invitationUrl)
      setInvitationExpiresAt(response.data.expiresAt)
      toast.success('Invitation link created. Share it with the invited email address.')
    } catch (error) {
      console.error('Unable to create team invitation link', error)
      const message = error.response?.data?.message || 'Unable to create an invitation link. Check your connection and try again.'
      setInviteError(message)
      toast.error(message)
    } finally {
      setIsCreatingLink(false)
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(invitationUrl)
      toast.success('Invitation link copied')
    } catch (error) {
      console.error('Unable to copy invitation link', error)
      toast.error('Could not copy the link. Select and copy it manually.')
    }
  }

  return (
    <div>
      {!isInviteOpen ? (
        <button
          type="button"
          onClick={() => setIsInviteOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
        >
          <FiUserPlus aria-hidden="true" />
          Invite member
        </button>
      ) : (
        <form onSubmit={handleInvite} className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 sm:min-w-[340px]">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-900">Invite to your team</p>
            <button
              type="button"
              onClick={() => setIsInviteOpen(false)}
              aria-label="Close invite form"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <FiX aria-hidden="true" />
            </button>
          </div>
          {inviteError && <p className="mb-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800" role="alert">{inviteError}</p>}
          <label className="mb-3 block text-xs font-medium text-slate-600">
            Email address
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setInvitationUrl('')
                setInviteError('')
              }}
              placeholder="name@example.com"
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            Team role
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            >
              <option value="Student">Student</option>
              <option value="Supervisor">Supervisor</option>
            </select>
          </label>
          <button
            type="submit"
            disabled={isSending || isCreatingLink}
            className="mt-4 w-full rounded-lg bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
          >
            {isSending ? 'Sending invitation…' : 'Send invitation'}
          </button>
          <button
            type="button"
            onClick={handleCreateLink}
            disabled={isSending || isCreatingLink}
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
          >
            {isCreatingLink ? 'Creating link…' : 'Create shareable invitation link'}
          </button>
          {invitationUrl && (
            <div className="mt-3 space-y-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3">
              <p className="text-sm font-semibold text-emerald-900">Link ready to share</p>
              <p className="text-xs leading-5 text-emerald-800">Only the account using {email.trim()} can accept this invitation. It expires {invitationExpiresAt ? new Date(invitationExpiresAt).toLocaleString() : 'after the configured invitation period'}.</p>
              <label className="sr-only" htmlFor="share-invitation-link">Shareable invitation link</label>
              <input id="share-invitation-link" readOnly value={invitationUrl} onFocus={(event) => event.target.select()} className="w-full rounded-md border border-emerald-200 bg-white px-2 py-2 text-xs text-slate-700" />
              <button type="button" onClick={handleCopyLink} className="w-full rounded-lg bg-emerald-800 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2">
                Copy invitation link
              </button>
            </div>
          )}
        </form>
      )}
    </div>
  )
}

export default InviteMember
