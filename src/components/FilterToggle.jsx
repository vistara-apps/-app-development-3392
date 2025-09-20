import React from 'react'

export function FilterToggle({ label, variant = 'onOff', value, options, onChange }) {
  if (variant === 'onOff') {
    return (
      <div className="flex items-center justify-between">
        <span className="text-white font-medium">{label}</span>
        <button
          onClick={() => onChange(!value)}
          className={`
            relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-200
            ${value ? 'bg-accent' : 'bg-white/20'}
          `}
        >
          <span
            className={`
              inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200
              ${value ? 'translate-x-6' : 'translate-x-1'}
            `}
          />
        </button>
      </div>
    )
  }

  if (variant === 'level') {
    return (
      <div className="space-y-2">
        <span className="text-white font-medium">{label}</span>
        <div className="flex space-x-2">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              className={`
                px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${value === option.value
                  ? 'bg-accent text-white'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
                }
              `}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return null
}