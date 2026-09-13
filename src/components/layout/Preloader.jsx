import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/useAppState'

const SEEN_KEY = 'sujeetha-portfolio-intro'

/**
 * One-time cinematic page-load overlay: monogram + progress line.
 * Skipped entirely for reduced-motion users and repeat views in a session.
 */
export default function Preloader() {
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !reduced && !sessionStorage.getItem(SEEN_KEY)
  })

  useEffect(() => {
    if (!visible) return undefined
    sessionStorage.setItem(SEEN_KEY, '1')
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      setVisible(false)
      document.body.style.overflow = ''
    }, 1500)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-void"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, ease: [0.21, 0.65, 0.35, 1] }}
            className="font-display text-5xl font-bold text-gradient text-glow"
          >
            S.
          </motion.div>
          <div className="mt-6 h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.15, ease: 'easeInOut' }}
              className="h-full w-full bg-gradient-to-r from-accent-dim via-accent-bright to-accent-dim"
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mt-4 font-mono text-[10px] uppercase tracking-widest2 text-mist"
          >
            Initializing intelligence
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}