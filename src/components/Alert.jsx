import clsx from 'clsx'

// Parte 3: as cores de fundo, borda e texto mudam de acordo com a prop `variant`
const variants = {
  success: {
    box: 'bg-emerald-50 border-emerald-300 text-emerald-800',
    icon: '✓',
    defaultTitle: 'Sucesso',
  },
  error: {
    box: 'bg-red-50 border-red-300 text-red-800',
    icon: '✕',
    defaultTitle: 'Erro',
  },
  warning: {
    box: 'bg-amber-50 border-amber-300 text-amber-900',
    icon: '!',
    defaultTitle: 'Atenção',
  },
}

export default function Alert({ variant = 'success', title, onClose, className, children }) {
  const style = variants[variant] ?? variants.success

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={clsx('flex items-start gap-3 rounded-lg border p-4', style.box, className)}
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/70 ring-1 ring-current text-sm font-bold"
      >
        {style.icon}
      </span>
      <div className="flex-1">
        <p className="font-semibold">{title ?? style.defaultTitle}</p>
        {children && <p className="mt-1 text-sm opacity-90">{children}</p>}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar alerta"
          className="rounded p-1 text-lg leading-none opacity-70 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          ×
        </button>
      )}
    </div>
  )
}
