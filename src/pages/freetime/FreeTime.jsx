import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { FiClock, FiRefreshCw, FiUser } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import { apiClient } from '../../api'
import useAuth from '../../hooks/useAuth'

const FreeTime = () => {
  const { team } = useAuth()
  const [bookingId, setBookingId] = useState('')
  const availability = useQuery(['available-schedules'], () => apiClient.get('/schedule/available'))
  const teamBookings = useQuery(['team-bookings'], () => apiClient.get('/booking/team'))
  const supervisors = availability.data?.data?.supervisors || []
  const bookings = teamBookings.data?.data?.bookings || []

  const handleBook = async (scheduleId) => {
    setBookingId(scheduleId)
    try {
      await apiClient.post('/booking/create', { scheduleId })
      toast.success('Supervisor availability booked')
      await Promise.all([availability.refetch(), teamBookings.refetch()])
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not book this availability')
    } finally {
      setBookingId('')
    }
  }

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return
    try {
      await apiClient.delete(`/booking/${encodeURIComponent(id)}`)
      toast.success('Booking cancelled')
      await Promise.all([availability.refetch(), teamBookings.refetch()])
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not cancel this booking')
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <section className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-cyan-700">Schedule</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Availability</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">View the availability saved for your account.</p>
        </div>
        <button type="button" onClick={() => Promise.all([availability.refetch(), teamBookings.refetch()])} disabled={availability.isFetching || teamBookings.isFetching} className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-60">
            <FiRefreshCw aria-hidden="true" className={availability.isFetching || teamBookings.isFetching ? 'animate-spin' : ''} />
            Refresh
          </button>
      </section>
      {availability.isLoading ? (
        <div role="status" className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Loading your availability…
        </div>
      ) : availability.isError ? (
        <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6" role="alert">
          <h2 className="font-semibold text-rose-900">Availability couldn’t be loaded</h2>
          <p className="mt-1 text-sm text-rose-800">{availability.error?.response?.data?.message || 'Check your connection and try again.'}</p>
          <button type="button" onClick={() => availability.refetch()} className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-rose-800 ring-1 ring-rose-200 hover:bg-rose-100">
            Try again
          </button>
        </section>
      ) : (
        <div className="space-y-5">
          {bookings.length > 0 && (
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <h2 className="font-semibold text-emerald-950">Your team bookings</h2>
              <ul className="mt-3 space-y-2">
                {bookings.map((booking) => (
                  <li key={booking.id} className="flex flex-col gap-3 rounded-xl bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div><p className="font-semibold text-slate-900">{booking.supervisor.name}</p><p className="text-sm text-slate-600">{new Date(booking.date).toLocaleDateString()} · {booking.time.from}–{booking.time.to}</p></div>
                    {team?.isOwner && <button type="button" onClick={() => handleCancel(booking.id)} className="rounded-lg border border-rose-200 px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50">Cancel booking</button>}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {supervisors.map((supervisor) => (
            <section key={supervisor.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3"><span className="rounded-xl bg-cyan-50 p-3 text-cyan-700"><FiUser /></span><div><h2 className="text-lg font-bold text-slate-900">{supervisor.name}</h2><p className="text-sm text-slate-500">{supervisor.email}</p></div></div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {supervisor.schedules.map((slot) => (
                  <div key={slot.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                    <div><p className="text-sm font-semibold text-slate-900">{new Date(slot.date).toLocaleDateString()}</p><p className="mt-1 flex items-center gap-1 text-sm text-slate-600"><FiClock />{slot.time.from}–{slot.time.to}</p></div>
                    {slot.isBooked ? <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">Booked</span> : <button type="button" disabled={!team || bookingId === slot.id} onClick={() => handleBook(slot.id)} className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-800 disabled:opacity-50">{bookingId === slot.id ? 'Booking…' : 'Book'}</button>}
                  </div>
                ))}
              </div>
              {supervisor.schedules.length === 0 && <p className="mt-4 text-sm text-slate-500">No availability published yet.</p>}
            </section>
          ))}
          {supervisors.length === 0 && <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center"><h2 className="font-semibold text-slate-900">No supervisors available</h2></section>}
        </div>
      )}
    </main>
  )
}

export default FreeTime
