import React, { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FiCheck, FiMail, FiUsers } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import { apiClient } from '../../api'
import AuthPage from '../../components/AuthPage'
import { PageRoutes } from '../../enum/routes.enum'
import useAuth from '../../hooks/useAuth'

const Invite = () => {
  const [queryParams] = useSearchParams()
  const status = queryParams.get('status')
  const teamId = queryParams.get('team')
  const invitationToken = queryParams.get('user')
  const { isAuthenticated, user, signout, getProject } = useAuth()
  const [result, setResult] = useState({ status: 'checking', message: '' })
  const attempted = useRef(false)
  const validLink = ['accept', 'decline'].includes(status) && Boolean(teamId && invitationToken)
  const returnTo = `/invite?${queryParams.toString()}`
  const signInLink = `/?returnTo=${encodeURIComponent(returnTo)}`
  const signedInEmail = user?.email?.trim().toLowerCase()

  useEffect(() => {
    if (!validLink) {
      setResult({ status: 'invalid', message: 'This invitation link is missing information or is not valid.' })
      return
    }

    if (!isAuthenticated) {
      attempted.current = false
      setResult({ status: 'needs-login', message: '' })
      return
    }

    if (!signedInEmail) {
      setResult({ status: 'needs-login', message: '' })
      return
    }

    if (attempted.current) return
    attempted.current = true
    setResult({ status: 'loading', message: '' })

    apiClient.post('/email/invite/response', {
      team: teamId,
      status,
      user: invitationToken,
    }).then((response) => {
      const message = response.data?.message || `Invitation ${status === 'accept' ? 'accepted' : 'declined'}`
      setResult({ status: 'success', message })
      toast.success(message)
      if (status === 'accept') {
        getProject.refetch().then((refreshedWorkspace) => {
          if (refreshedWorkspace.isError) {
            console.error('Invitation was accepted but workspace refresh failed', refreshedWorkspace.error)
            toast.error('Invitation accepted, but workspace details could not be refreshed. Reload your workspace.')
          }
        }).catch((error) => {
          console.error('Invitation was accepted but workspace refresh failed', error)
          toast.error('Invitation accepted, but workspace details could not be refreshed. Reload your workspace.')
        })
      }
    }).catch((error) => {
      console.error('Unable to respond to team invitation', error)
      const message = error.response?.data?.message || 'We could not process this invitation. It may have expired or already been used.'
      setResult({ status: 'error', message, requiresDifferentAccount: error.response?.status === 403 })
      toast.error(message)
    })
  }, [getProject, invitationToken, isAuthenticated, signedInEmail, status, teamId, validLink])

  if (!validLink) {
    return (
      <AuthPage title="Invitation unavailable" description="This invitation link is incomplete or invalid.">
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          Check that you opened the full invitation link from your email.
        </div>
        <Link to={PageRoutes.LOGIN} className="mt-5 block text-center text-sm font-semibold text-cyan-300 hover:text-cyan-200">
          Return to sign in
        </Link>
      </AuthPage>
    )
  }

  if (result.status === 'needs-login') {
    const wrongAccount = isAuthenticated && signedInEmail
    return (
      <AuthPage
        title={wrongAccount ? 'Use the invited account' : 'Sign in to continue'}
        description={wrongAccount
          ? 'This invitation can only be used by the email address it was sent to.'
          : 'Sign in with the email address that received this invitation.'}
      >
        <div className="rounded-xl border border-cyan-900/60 bg-slate-800/80 p-4 text-sm text-slate-200">
          <div className="flex items-start gap-3">
            <FiMail className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" />
            <p>For security, the invitation is tied to its recipient’s account. The backend will verify the email before changing team membership.</p>
          </div>
        </div>
        {wrongAccount && (
          <button
            type="button"
            onClick={() => signout()}
            className="mt-4 w-full rounded-xl border border-slate-600 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            Sign out of {user.email}
          </button>
        )}
        <Link to={signInLink} className="mt-4 block rounded-xl bg-cyan-300 px-4 py-3 text-center text-sm font-bold text-slate-950 hover:bg-cyan-200">
          Continue to sign in
        </Link>
      </AuthPage>
    )
  }

  return (
    <AuthPage
      title={result.status === 'loading' ? 'Processing invitation' : result.status === 'success' ? 'Invitation updated' : result.status === 'invalid' ? 'Invitation unavailable' : 'Could not process invitation'}
      description={result.status === 'loading' ? 'Please wait while we update your team membership.' : 'Team invitation'}
    >
      <div role={result.status === 'error' || result.status === 'invalid' ? 'alert' : 'status'} className={`rounded-xl border p-4 text-sm ${
        result.status === 'success'
          ? 'border-emerald-800/60 bg-emerald-950/30 text-emerald-100'
          : result.status === 'error' || result.status === 'invalid'
            ? 'border-rose-800/60 bg-rose-950/30 text-rose-100'
            : 'border-cyan-900/60 bg-slate-800/80 text-slate-200'
      }`}>
        <div className="flex items-start gap-3">
          {result.status === 'success' ? <FiCheck className="mt-0.5 shrink-0" aria-hidden="true" /> : <FiUsers className="mt-0.5 shrink-0" aria-hidden="true" />}
          <p>{result.message || 'Processing your response…'}</p>
        </div>
      </div>
      {result.status === 'success' && (
        <Link to={PageRoutes.HOME} className="mt-5 block rounded-xl bg-cyan-300 px-4 py-3 text-center text-sm font-bold text-slate-950 hover:bg-cyan-200">
          Go to your workspace
        </Link>
      )}
      {(result.status === 'error' || result.status === 'invalid') && (
        <>
          {result.requiresDifferentAccount && (
            <button type="button" onClick={signout} className="mt-4 w-full rounded-xl border border-slate-600 px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-300">
              Sign out and use another account
            </button>
          )}
          <Link to={signInLink} className="mt-5 block text-center text-sm font-semibold text-cyan-300 hover:text-cyan-200">
            Return to sign in
          </Link>
        </>
      )}
    </AuthPage>
  )
}

export default Invite
