import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { NAV_LINKS, SITE } from '../../config/site.config'
import { useActiveSection } from '../../hooks/useActiveSection'
import MobileMenu from './MobileMenu'
import { IconMenu } from '../ui/Icons'

const SECTION_IDS = NAV_LINKS.map((l) => l.id)

/**
 * Minimal premium navigation:
 * - glass bar appears after scrolling
 * - active-section underline glow (desktop)
 * - animated full-screen menu (mobile)
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(useMemo(() => SECTION_IDS, []))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.6, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled ? 'glass-strong shadow-card' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-[72px] lg:px-10"
        >
          {/* Wordmark */}
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label={`${SITE.name} — home`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 font-display text-sm font-bold text-accent-bright transition-all duration-300 group-hover:shadow-glow">
              S.
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-widest2 text-slate-400 sm:block">
              {SITE.name}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative py-2 font-mono text-[11px] tracking-[0.18em] transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-gradient-to-r from-accent to-transparent transition-all duration-300 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-0 h-px w-full bg-accent blur-[3px]" />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="rounded-md p-2 text-slate-200 transition-colors hover:text-white lg:hidden"
          >
            <IconMenu size={24} />
          </button>
        </nav>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}