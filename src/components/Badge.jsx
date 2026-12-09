import clsx from 'clsx'

const variants = {
  default: 'bg-slate-100 text-slate-700 ring-slate-200',
  primary: 'bg-blue-50 text-blue-700 ring-blue-200',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  warning: 'bg-amber-50 text-amber-800 ring-amber-200',
  danger: 'bg-red-50 text-red-700 ring-red-200',
}

export default function Badge({ variant = 'default', rounded = true, className, children }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        rounded ? 'rounded-full' : 'rounded-md',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
