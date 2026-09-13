/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CENTRAL SITE CONFIGURATION
 *  Every URL, handle and identity detail used across the portfolio lives here.
 *  Replace the placeholder values marked with TODO — nothing else needs editing.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const SITE = {
  name: 'Sujeetha S.',
  shortName: 'S.',
  role: 'Data Science × AI × Software Engineering',
  tagline:
    'I build intelligent systems that turn real-world problems into practical, data-driven solutions.',
  education: 'Integrated M.Tech Data Science',
  institution: 'VIT Vellore',

  email: 'sujeethasubramani58@gmail.com',

  resumePath: './resume.pdf', // replace public/resume.pdf with the final PDF
}

export const SOCIALS = {
   github: 'https://github.com/sujeetha16', // verified — professional profile
   githubUsername: 'sujeetha16',

   linkedin: 'https://www.linkedin.com/in/sujeetha-s-989377334/',

   // Student/alternate GitHub (academic work)
   githubStudent: 'https://github.com/sujeethas2024-netizen',

   // TODO: add X/Twitter only if desired; leave '' to hide
   twitter: '',
}

export const SEO = {
  title: 'Sujeetha S. | Data Science × AI × Software Engineering',
  description:
    'Portfolio of Sujeetha S., an Integrated M.Tech Data Science student building intelligent systems across AI, machine learning, software engineering and data-driven applications.',
  url: 'https://sujeetha16.github.io/sujeetha-3d-portfolio/',
}

/** Navigation model — ids map to section DOM ids. */
export const NAV_LINKS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'work', label: 'WORK' },
  { id: 'stack', label: 'STACK' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'resume', label: 'RESUME' },
  { id: 'contact', label: 'CONTACT' },
]