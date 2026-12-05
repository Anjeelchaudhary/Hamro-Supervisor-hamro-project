import React, { useState } from 'react'
import { FiCheck, FiClock } from 'react-icons/fi'
import { toast } from 'react-hot-toast'
import { apiClient } from '../api'

const AddTime = ({ item, onSaved }) => {
  const [isSet, setIsSet] = useState(Boolean(item.isSaved))
  const [isSaving, setIsSaving] = useState(false)
  const [time, setTime] = useState(item.time ?? { from: '', to: '' })
  const selectedDate = new Date(item.date)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSet || isSaving) return
    if (!time.from || !time.to || time.to <= time.from) {
      toast.error('Choose an end time that is later than the start time.')
      return
    }

    setIsSaving(true)
    try {
      const response = await apiClient.post('/schedule/create', { date: item.date, time })
      setIsSet(true)
      onSaved?.(response.data?.schedule ?? { ...item, time })
      toast.success('Availability saved')
    } catch (error) {
      console.error('Unable to save schedule', error)
      toast.error(error.response?.data?.message || 'Unable to save availability. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Selected date</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {Number.isNaN(selectedDate.getTime())
              ? 'Invalid date'
              : selectedDate.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        {isSet && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <FiCheck aria-hidden="true" />
            Saved
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="block text-xs font-medium text-slate-600">
          From
          <span className="relative mt-1.5 block">
            <FiClock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="time"
              name="from"
              required
              disabled={isSet || isSaving}
              value={time.from}
              onChange={(event) => setTime((previous) => ({ ...previous, from: event.target.value }))}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-2 text-sm text-slate-800 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 disabled:bg-slate-50"
            />
          </span>
        </label>
        <label className="block text-xs font-medium text-slate-600">
          To
          <span className="relative mt-1.5 block">
            <FiClock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="time"
              name="to"
              required
              min={time.from || undefined}
              disabled={isSet || isSaving}
              value={time.to}
              onChange={(event) => setTime((previous) => ({ ...previous, to: event.target.value }))}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-2 text-sm text-slate-800 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 disabled:bg-slate-50"
            />
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isSet || isSaving}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-emerald-700"
      >
        {isSet ? <><FiCheck aria-hidden="true" /> Availability saved</> : isSaving ? 'Saving…' : 'Save availability'}
      </button>
    </form>
  )
}

export default AddTime
