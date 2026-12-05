import React from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { PageRoutes } from '../enum/routes.enum'
import { getInvitationReturnTo } from '../utils/invitation'

const AuthPage = ({ title, description, children }) => {
  const { pathname, search } = useLocation()
  const [searchParams] = useSearchParams()
  const returnTo = getInvitationReturnTo(searchParams.get('returnTo'))
    || getInvitationReturnTo(`${pathname}${search}`)
  const loginPath = returnTo ? `${PageRoutes.LOGIN}?returnTo=${encodeURIComponent(returnTo)}` : PageRoutes.LOGIN
  const registerPath = returnTo ? `${PageRoutes.REGISTER}?returnTo=${encodeURIComponent(returnTo)}` : PageRoutes.REGISTER

  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
    <img
      src="/img.webp"
      alt=""
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-slate-950/70" />

    <section className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-slate-900/85 p-6 shadow-2xl backdrop-blur-md sm:p-9">
      <header className="mb-7 text-center">
        <img src="/hamro.png" alt="" className="mx-auto mb-3 h-16 w-16 object-contain" />
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
          Hamro Supervisor
        </p>
        <h1 className="mt-4 text-2xl font-bold text-white">{title}</h1>
        <p className="mt-2 text-sm text-slate-300">{description}</p>
      </header>

      <nav aria-label="Account" className="mb-6 grid grid-cols-2 rounded-xl bg-slate-800 p-1">
        <Link
          to={loginPath}
          aria-current={pathname === PageRoutes.LOGIN ? 'page' : undefined}
          className={`rounded-lg px-4 py-2 text-center text-sm font-semibold transition ${
            pathname === PageRoutes.LOGIN
              ? 'bg-cyan-300 text-slate-950 shadow'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Sign in
        </Link>
        <Link
          to={registerPath}
          aria-current={pathname === PageRoutes.REGISTER ? 'page' : undefined}
          className={`rounded-lg px-4 py-2 text-center text-sm font-semibold transition ${
            pathname === PageRoutes.REGISTER
              ? 'bg-cyan-300 text-slate-950 shadow'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Create account
        </Link>
      </nav>

      {children}
    </section>
  </main>
}

export default AuthPage
