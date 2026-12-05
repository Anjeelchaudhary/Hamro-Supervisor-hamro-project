import React from 'react'

const Input = ({ label, type = 'text', placeholder, className = '', value, name, ...props }) => {
  const errorId = `${name}-error`

  return (
    <div className="w-full">
      <input
        {...props}
        id={name}
        className={`w-full rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30 ${label ? 'border-red-400 focus:border-red-400 focus:ring-red-400/30' : ''} ${className}`}
        type={type}
        placeholder={placeholder}
        name={name}
        value={value}
        aria-invalid={Boolean(label)}
        aria-describedby={label ? errorId : undefined}
      />
      {label && <p id={errorId} className="mt-1 text-sm text-red-300">{label}</p>}
    </div>
  )
}

export default Input
