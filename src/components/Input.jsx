import { useId } from 'react'
import clsx from 'clsx'

const sizes = {
  sm: 'h-8 text-sm',
  md: 'h-10 text-sm',
  lg: 'h-12 text-base',
}

export default function Input({
  label,
  helperText,
  error,
  size = 'md',
  id,
  className,
  ...props
}) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const message = error || helperText

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        className={clsx(
          'w-full rounded-lg border bg-white px-3 text-slate-900 placeholder:text-slate-400 transition-colors',
          'focus:outline-none focus:ring-2',
          'disabled:cursor-not-allowed disabled:bg-slate-100',
          error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
            : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200',
          sizes[size],
        )}
        {...props}
      />
      {message && (
        <p id={messageId} className={clsx('text-xs', error ? 'text-red-600' : 'text-slate-500')}>
          {message}
        </p>
      )}
    </div>
  )
}
