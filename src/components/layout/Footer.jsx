import { SITE, SOCIALS } from '../../config/site.config'
import { IconGitHub, IconLinkedIn } from '../ui/Icons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-10 border-t border-line bg-void/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 font-display text-xs font-bold text-accent-bright">
            S.
          </span>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-slate-500">
            © {year} {SITE.name}
          </p>
        </div>

        <p className="font-mono text-[10px] uppercase tracking-widest2 text-slate-600">
          Built with React · Three.js · Tailwind
        </p>

        <div className="flex items-center gap-3">
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-md p-2 text-slate-400 transition-all hover:text-white hover:shadow-glow"
          >
            <IconGitHub size={18} />
          </a>
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-md p-2 text-slate-400 transition-all hover:text-white hover:shadow-glow"
          >
            <IconLinkedIn size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}