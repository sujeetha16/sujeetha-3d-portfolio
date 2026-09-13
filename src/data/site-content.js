/**
 * All remaining section content: technology constellation, journey timeline,
 * verified achievements, beyond-code interests, build process and philosophy.
 */

/* ─────────────────────────── TECHNOLOGY CONSTELLATION ───────────────────── */
export const TECH_CATEGORIES = [
  {
    id: 'languages',
    label: 'Languages',
    color: '#4f7cff',
    items: ['Python', 'C++', 'SQL', 'R', 'JavaScript'],
  },
  {
    id: 'data-ai',
    label: 'Data & AI',
    color: '#22d3ee',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Data Analysis',
      'NumPy',
      'Pandas',
      'Data Visualization',
    ],
  },
  {
    id: 'web',
    label: 'Web',
    color: '#a78bfa',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Flask', 'Node.js', 'REST APIs'],
  },
  {
    id: 'databases',
    label: 'Databases',
    color: '#4ade80',
    items: ['MySQL', 'SQLite', 'MongoDB'],
  },
  {
    id: 'cloud-tools',
    label: 'Cloud & Tools',
    color: '#fbbf24',
    items: ['AWS', 'Git', 'GitHub', 'VS Code', 'Streamlit'],
  },
]

/* ────────────────────────────────── JOURNEY ─────────────────────────────── */
export const JOURNEY = [
  {
    year: '2024',
    title: 'Started Integrated M.Tech in Data Science',
    text: 'Began the five-year Integrated M.Tech program in Data Science at VIT Vellore — the foundation for everything built since.',
  },
  {
    year: '2025',
    title: 'Smart Farming System',
    text: 'Designed and presented a smart farming solution combining sensing, weather data and deep learning at the Industry Academia Conclave (IAC 2025).',
  },
  {
    year: '2025–2026',
    title: 'Expanded into AI, Full-Stack Development and Software Engineering',
    text: 'Broadened from data science into full-stack builds — Flask platforms, databases, game-theoretic systems and ML-driven backends.',
  },
  {
    year: '2026',
    title: 'Building intelligent systems and production-oriented projects',
    text: 'Focused on shipping complete, production-oriented systems that solve real problems end to end.',
  },
  {
    year: 'NEXT',
    title: 'AI / Data Science Internship',
    text: 'Looking for an environment where intelligent systems get built, tested and shipped for real users.',
  },
]

export const JOURNEY_CREED = ['BUILD', 'LEARN', 'SHIP', 'REPEAT']

/* ─────────────────────────────── ACHIEVEMENTS ───────────────────────────── */
export const ACHIEVEMENTS = [
  {
    icon: 'institution',
    title: 'VIT Vellore',
    text: 'Campus home for the Integrated M.Tech journey.',
  },
  {
    icon: 'graduation',
    title: 'Integrated M.Tech Data Science',
    text: 'Five-year integrated program focused on data science and AI.',
  },
  {
    icon: 'podium',
    title: 'Industry Academia Conclave',
    text: 'Presented work at IAC 2025 at VIT.',
  },
  {
    icon: 'leaf',
    title: 'Smart Farming System',
    text: 'The project presented at the conclave — AI × IoT × agriculture.',
  },
  {
    icon: 'folder',
    title: 'Personal & Academic Projects',
    text: 'A growing portfolio of self-driven and coursework-built systems.',
  },
]

/* ─────────────────────────────── BEYOND CODE ────────────────────────────── */
export const BEYOND_CODE = {
  heading: "WHEN I'M NOT BUILDING",
  quote: 'Curiosity doesn\u2019t stop when the code does.',
  interests: [
    { icon: 'book', label: 'Reading' },
    { icon: 'music', label: 'Singing' },
    { icon: 'waveform', label: 'Dancing' },
    { icon: 'chess', label: 'Chess' },
    { icon: 'bulb', label: 'Exploring ideas' },
  ],
}

/* ───────────────────────────── HOW I BUILD ──────────────────────────────── */
export const PROCESS_STEPS = [
  { step: '01', name: 'PROBLEM', caption: 'Start from a real need.' },
  { step: '02', name: 'RESEARCH', caption: 'Understand before acting.' },
  { step: '03', name: 'DESIGN', caption: 'Architecture before code.' },
  { step: '04', name: 'BUILD', caption: 'Turn design into reality.' },
  { step: '05', name: 'TEST', caption: 'Validate every assumption.' },
  { step: '06', name: 'DEPLOY', caption: 'Ship it to real users.' },
  { step: '07', name: 'ITERATE', caption: 'Feedback drives version two.' },
]

export const PROCESS_DESCRIPTION =
  'I approach projects by first understanding the problem, then designing a practical architecture before implementing and validating the solution.'

/* ─────────────────────────────── PHILOSOPHY ─────────────────────────────── */
export const PHILOSOPHY = {
  quote: 'Don\u2019t just learn technology. Build something with it.',
  lines: [
    'Every project is an experiment.',
    'Every bug is feedback.',
    'Every failure is iteration.',
    'Every idea is an opportunity to build.',
  ],
}

/* ───────────────────────────────── ABOUT ────────────────────────────────── */
export const ABOUT = {
  heading: 'MORE THAN A DEVELOPER. A BUILDER.',
  paragraphs: [
    "I'm Sujeetha S., an Integrated M.Tech Data Science student at VIT Vellore with a passion for building intelligent, practical, and visually engaging technology.",
    'My journey spans data science, machine learning, web development, software engineering, cloud technologies, and problem-solving.',
    'I enjoy taking an idea from a real-world problem → designing a solution → building the system → testing it → and turning it into something people can actually use.',
    "I'm particularly interested in AI-driven systems, data-centric applications, intelligent automation, and software that creates measurable impact.",
  ],
  pillars: [
    { icon: 'data', title: 'DATA', text: 'Finding patterns. Extracting insights. Making decisions.' },
    { icon: 'ai', title: 'AI', text: 'Building systems that learn from information.' },
    { icon: 'engineering', title: 'ENGINEERING', text: 'Turning ideas into reliable software.' },
    { icon: 'creativity', title: 'CREATIVITY', text: 'Designing experiences people remember.' },
  ],
}