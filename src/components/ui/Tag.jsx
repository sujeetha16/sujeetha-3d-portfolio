/** Small pill used for technologies, categories and features. */
export default function Tag({ children, color, className = '' }) {
  const style = color
    ? { borderColor: `${color}44`, color: `${color}dd`, background: `${color}0d` }
    : undefined
  return (
    <span
      style={style}
      className={`inline-flex items-center rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-wide text-slate-300 ${className}`}
    >
      {children}
    </span>
  )
}