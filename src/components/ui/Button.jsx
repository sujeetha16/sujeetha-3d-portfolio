import { IconArrowRight } from './Icons'

/**
 * Premium button/link. Renders <a> when href is given, else <button>.
 * variants: primary (solid accent) | outline (glass border) | ghost (text)
 */
export default function Button({
  href,
  variant = 'primary',
  children,
  className = '',
  arrow = false,
  external = false,
  ...rest
}) {
  const styles = {
    primary:
      'bg-accent text-white shadow-glow hover:bg-accent-bright hover:shadow-glow-lg border border-accent/60',
    outline:
      'glass text-slate-100 hover:border-accent/50 hover:text-white hover:shadow-glow',
    ghost:
      'text-slate-300 hover:text-white border border-transparent hover:border-line',
  }[variant]

  const cls =
    `group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-[13px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 hover:translate-y-[-1px] focus-visible:outline-accent ${styles} ${className}`

  const inner = (
    <>
      {children}
      {arrow && (
        <IconArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {inner}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  )
}