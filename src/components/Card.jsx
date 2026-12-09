import clsx from 'clsx'

const variants = {
  default: 'border border-slate-200 bg-white',
  elevated: 'border border-slate-100 bg-white shadow-md',
  highlight: 'border-2 border-blue-500 bg-white',
}

// Card refatorado: antes usava um arquivo Card.css, agora usa apenas classes do Tailwind
export default function Card({
  title,
  subtitle,
  image,
  imageAlt = '',
  footer,
  variant = 'default',
  className,
  children,
}) {
  return (
    <article className={clsx('flex flex-col overflow-hidden rounded-xl', variants[variant], className)}>
      {image && <img src={image} alt={imageAlt} className="h-40 w-full object-cover" />}
      <div className="flex flex-1 flex-col gap-2 p-5">
        {title && <h3 className="text-lg font-semibold text-slate-900">{title}</h3>}
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        {children && <div className="text-sm leading-relaxed text-slate-700">{children}</div>}
      </div>
      {footer && (
        <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3">{footer}</div>
      )}
    </article>
  )
}
