import React from 'react'
import { Link } from 'react-router-dom'
import { FiBell, FiUsers } from 'react-icons/fi'
import { PageRoutes } from '../../enum/routes.enum'

const Notification = () => (
  <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
    <section className="mb-7">
      <p className="text-sm font-semibold text-cyan-700">Updates</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Notifications</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">Stay informed about activity in your workspace.</p>
    </section>
    <section className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center shadow-sm sm:px-8">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
        <FiBell size={25} aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-lg font-bold text-slate-900">In-app notifications aren’t connected yet</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        This page will show workspace alerts when a notification service is available. Team invitations are delivered by email.
      </p>
      <Link to={PageRoutes.PROJECT} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2">
        <FiUsers aria-hidden="true" /> View your team
      </Link>
    </section>
  </main>
)

export default Notification
