import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '../../config/site.config'
import { IconClose } from '../ui/Icons'

/**
 * Full-screen animated overlay menu for mobile.
 * Locks body scroll while open; closes on link tap or Escape.
 */
export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[110] flex flex-col bg-void/95 backdrop-blur-xl lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="flex items-center justify-between px-6 py-5">
            <span className="font-display text-lg font-bold text-white">S.</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-md p-2 text-slate-300 transition-colors hover:text-white"
            >
              <IconClose size={26} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={onClose}
                initial={{ opacity: 0, x: -28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ delay: 0.06 * i + 0.08, duration: 0.4, ease: 'easeOut' }}
                className="group flex items-baseline gap-4 border-b border-line py-4"
              >
                <span className="font-mono text-xs text-accent-bright">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-3xl font-semibold tracking-wide text-slate-200 transition-colors group-hover:text-white">
                  {link.label}
                </span>
              </motion.a>
            ))}
          </nav>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="px-8 pb-10 font-mono text-[10px] uppercase tracking-widest2 text-mist"
          >
            Data Science × AI × Software Engineering
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}