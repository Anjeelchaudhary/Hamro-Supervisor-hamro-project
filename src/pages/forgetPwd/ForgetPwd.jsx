import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FiArrowLeft, FiMail } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import AuthPage from '../../components/AuthPage'
import { PageRoutes } from '../../enum/routes.enum'
import { apiClient } from '../../api'

const ForgetPwd = () => {
  const [searchParams] = useSearchParams()
  const resetToken = searchParams.get('token') || ''
  const resetEmail = searchParams.get('email') || ''
  const [email, setEmail] = useState(resetEmail)
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)
    setMessage('')
    try {
      if (resetToken) {
        const response = await apiClient.post('/password/reset/confirm', { email: email.trim(), token: resetToken, password })
        setMessage(response.data.message)
        toast.success(response.data.message)
      } else {
        const response = await apiClient.post('/password/reset/request', { email: email.trim() })
        setMessage(response.data.message)
        toast.success(response.data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Password reset request failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthPage title="Password recovery" description={resetToken ? 'Choose a new password for your account.' : 'Request a secure password reset link.'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-medium text-slate-200">
          Email address
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-300"
          />
        </label>
        {resetToken && (
          <label className="block text-sm font-medium text-slate-200">
            New password
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-white outline-none focus:border-cyan-300"
            />
          </label>
        )}
        {message && <p className="rounded-xl border border-emerald-700/50 bg-emerald-950/40 p-3 text-sm text-emerald-100">{message}</p>}
        <button type="submit" disabled={isSubmitting} className="w-full rounded-xl bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200 disabled:opacity-60">
          {isSubmitting ? 'Please wait…' : resetToken ? 'Reset password' : 'Send reset link'}
        </button>
      </form>
      <Link to={PageRoutes.LOGIN} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-600 px-4 py-3 text-sm font-bold text-slate-200 hover:bg-slate-800">
        <FiArrowLeft aria-hidden="true" /> Back to sign in
      </Link>
    </AuthPage>
  )
}

export default ForgetPwd
