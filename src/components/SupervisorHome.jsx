import React, { useEffect, useState } from 'react'
import Calendar from 'react-calendar'
import { FiCalendar, FiClock } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import { v4 as uuidv4 } from 'uuid'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { get_freetime } from '../api'
import AddTime from './AddTime'
import './SupervisorHome.css'

const dateKey = (date) => {
  const parsedDate = date instanceof Date ? date : new Date(date)
  return `${parsedDate.getFullYear()}-${parsedDate.getMonth()}-${parsedDate.getDate()}`
}

const SupervisorHome = () => {
  const [date, setDate] = useState(new Date())
  const [schedule, setSchedule] = useState([])
  const queryClient = useQueryClient()
  const { data: scheduleResponse, isLoading, isError, refetch } = useQuery(['freetime'], get_freetime, {
    onError: (error) => {
      console.error('Unable to load supervisor availability', error)
    },
  })

  useEffect(() => {
    if (!scheduleResponse) return
    const savedSchedules = Array.isArray(scheduleResponse.data)
      ? scheduleResponse.data
      : scheduleResponse.data?.schedule ?? []
    setSchedule((previous) => {
      const mergedSchedules = [...savedSchedules.map((item) => ({ ...item, isSaved: true }))]
      previous
        .filter((item) => !item.isSaved)
        .forEach((item) => {
          if (!mergedSchedules.some((saved) => dateKey(saved.date) === dateKey(item.date))) {
            mergedSchedules.push(item)
          }
        })
      return mergedSchedules
    })
  }, [scheduleResponse])

  const handleDateChange = (selectedDate) => {
    if (isLoading || isError) return
    if (schedule.length >= 4) {
      toast.error('You can add up to 4 availability slots at a time.')
      return
    }

    if (schedule.some((item) => dateKey(new Date(item.date)) === dateKey(selectedDate))) {
      toast.error('That date is already in your availability list.')
      return
    }

    setDate(selectedDate)
    const stableDate = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate(),
      12,
    )
    setSchedule((previous) => [...previous, { id: uuidv4(), date: stableDate.toISOString() }])
  }

  const handleSaved = (clientId, savedSchedule) => {
    setSchedule((previous) => previous.map((item) => (
      item.id === clientId
        ? { ...item, id: savedSchedule.id, date: savedSchedule.date, time: savedSchedule.time, isSaved: true }
        : item
    )))
    queryClient.setQueryData(['freetime'], (previous) => {
      if (!previous) return { data: [savedSchedule] }
      const schedules = Array.isArray(previous.data) ? previous.data : previous.data?.schedule ?? []
      return { ...previous, data: [...schedules, savedSchedule] }
    })
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <section className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-cyan-700">Your schedule</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950">Availability</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Choose the dates you’re available, then set a time window for each one.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
          <FiCalendar className="text-cyan-700" aria-hidden="true" />
          {schedule.length} of 4 dates selected
        </div>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.9fr)]">
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5">
            <h2 className="font-semibold text-slate-900">Select a date</h2>
            <p className="mt-1 text-sm text-slate-500">Choose up to four dates for your availability.</p>
          </div>
          <Calendar
            onChange={handleDateChange}
            value={date}
            className="supervisor-calendar mx-auto"
            next2Label={null}
            prev2Label={null}
            tileClassName={({ date: tileDate, view }) => (
              view === 'month' && schedule.some((item) => dateKey(item.date) === dateKey(tileDate))
                ? 'availability-date'
                : null
            )}
          />
          <p className="mt-4 text-center text-xs text-slate-500" aria-live="polite">
            Selected date: {date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-900">Availability slots</h2>
              <p className="mt-1 text-sm text-slate-500">Set a start and end time for each date.</p>
            </div>
            <span className="rounded-lg bg-cyan-50 p-2 text-cyan-700">
              <FiClock aria-hidden="true" />
            </span>
          </div>

          {isLoading ? (
            <p className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500" role="status">
              Loading your saved availability…
            </p>
          ) : isError ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-6 text-center">
              <p className="text-sm font-medium text-rose-800">Couldn’t load your saved availability.</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-3 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-rose-800 ring-1 ring-rose-200 hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-400"
              >
                Try again
              </button>
            </div>
          ) : schedule.length > 0 ? (
            <div className="space-y-3">
              {schedule.map((item) => (
                <AddTime
                  key={item.id}
                  item={item}
                  onSaved={(savedSchedule) => handleSaved(item.id, savedSchedule)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-cyan-700 shadow-sm">
                <FiCalendar aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-semibold text-slate-800">No dates selected</p>
              <p className="mt-1 text-sm text-slate-500">Choose a date on the calendar to add an availability slot.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default SupervisorHome
