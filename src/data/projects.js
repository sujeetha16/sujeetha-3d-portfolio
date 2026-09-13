/**
 * Project case-study data.
 * `github` / `demo` are intentionally empty until real URLs are provided —
 * the UI renders those buttons only when a link exists (no fake links).
 * `accent` drives each card's visual identity.
 */
export const PROJECTS = [
  {
    id: 'smart-farming',
    index: '01',
    title: 'Smart Farming System',
    category: ['AI', 'IoT', 'Agriculture'],
    description:
      'Developed a smart farming solution combining environmental sensing, weather information, and deep-learning-based image analysis to support data-driven agricultural decisions.',
    tech: ['Python', 'Deep Learning', 'Weather API', 'Sensors', 'Data Analysis'],
    problem:
      'Farmers often make irrigation and crop-health decisions without timely, localized data — relying on intuition instead of measurable signals from their own fields.',
    solution:
      'A decision-support system that fuses on-site environmental sensing, external weather information, and deep-learning-based crop image analysis into one coherent, data-driven workflow.',
    architecture:
      'Sensor readings and weather API feeds flow into a Python analysis layer; a deep-learning model interprets crop imagery; the combined insights surface as clear, actionable agricultural signals.',
    contribution:
      'Designed the overall system architecture, built the deep-learning image-analysis pipeline and data-analysis workflow, and integrated weather information into the platform.',
    achievement: 'Presented at the Industry Academia Conclave (IAC 2025) at VIT.',
    features: null,
    github: '',
    demo: '',
    accent: '#4ade80',
  },
  {
    id: 'blood-donation',
    index: '02',
    title: 'Blood Donation Service System',
    category: ['Full-Stack', 'Healthcare', 'Software Engineering'],
    description:
      'Designed a platform connecting blood donors and recipients through blood-group-based search, emergency requests, donor registration, rare-blood identification, and verification workflows.',
    tech: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    problem:
      'In urgent situations, finding compatible — and especially rare — blood donors quickly is slow, fragmented and unreliable.',
    solution:
      'A full-stack platform that connects donors and recipients directly: searchable by blood group, responsive to emergency requests, and trustworthy through verification workflows.',
    architecture:
      'A Flask application layer with SQLite persistence powers donor registration, blood-group search, request handling and rare-blood tagging, served through an HTML/CSS/JavaScript front end.',
    contribution:
      'Designed the data model and verification workflow, implemented the Flask backend with SQLite, and built the complete front-end experience.',
    features: [
      'Donor registration',
      'Blood-group search',
      'Blood requests',
      'Emergency alerts',
      'Rare blood tagging',
      'Verification workflow',
    ],
    github: '',
    demo: '',
    accent: '#fb7185',
  },
  {
    id: 'wifi-bandwidth',
    index: '03',
    title: 'Smart Wi-Fi Bandwidth Sharing',
    category: ['Game Theory', 'Networking', 'Full Stack'],
    description:
      'Designed a game-theoretic bandwidth allocation system that models users as competing agents and distributes available network resources based on strategic behavior and fairness.',
    tech: ['Python', 'Game Theory', 'Flask', 'MySQL', 'Bootstrap', 'Chart.js'],
    problem:
      'Shared networks suffer when bandwidth is split naively — heavy users degrade everyone\u2019s experience and no mechanism encourages fair behavior.',
    solution:
      'An allocation engine grounded in game theory: users are modeled as strategic agents, and bandwidth is distributed according to equilibrium behavior balanced with fairness criteria.',
    architecture:
      'Python implements the game-theoretic allocation logic; Flask exposes it through a web interface backed by MySQL; Chart.js renders allocation outcomes and network behavior visually.',
    contribution:
      'Formulated the strategic-agent model and fairness-aware allocation logic, implemented the Flask + MySQL stack, and designed the data-visualization layer.',
    highlights: [
      'Strategic decision making',
      'Fairness',
      'Bandwidth allocation',
      'Networking',
      'Data visualization',
    ],
    github: '',
    demo: '',
    accent: '#22d3ee',
  },
  {
    id: 'crimesense',
    index: '04',
    title: 'CrimeSense',
    category: ['Machine Learning', 'Data Analysis', 'Backend'],
    description:
      'Developed a crime hotspot analysis and proximity alert system designed to identify patterns in crime data and provide location-aware insights.',
    tech: ['Python', 'Flask', 'Machine Learning', 'Data Analysis', 'SQLite'],
    problem:
      'Crime records are dense, noisy and hard to act on — patterns that could inform safer decisions remain invisible in raw data.',
    solution:
      'An analytical backend that applies machine learning to historical crime data to detect hotspot patterns and deliver location-aware proximity alerts.',
    architecture:
      'Crime datasets are cleaned and analyzed in Python; ML models identify spatial-temporal hotspots; a Flask service backed by SQLite serves pattern insights and alert queries.',
    contribution:
      'Built the data-analysis pipeline, trained and evaluated the hotspot-detection models, and implemented the Flask backend with location-aware alerting.',
    github: '',
    demo: '',
    accent: '#a78bfa',
  },
  {
    id: 'focusverse',
    index: '05',
    title: 'FocusVerse / FocusFlow',
    category: ['EdTech', 'Product Design', 'Gamification'],
    description:
      'A Gen-Z-focused study and productivity experience designed to make focused learning more engaging through gamification and interactive experiences.',
    tech: ['Product Design', 'Gamification', 'Interactive UI', 'Progress Tracking'],
    problem:
      'Traditional productivity tools feel sterile and easy to abandon — especially for Gen-Z learners who thrive on feedback, progress and play.',
    solution:
      'A study companion that turns focus into an engaging loop: sessions, rewards, streaks and visible progress make sustained learning genuinely enjoyable.',
    architecture:
      'Product-design-first build: interactive focus sessions feed a gamification engine (rewards, levels, streaks) with continuous progress tracking surfaced through an expressive UI.',
    contribution:
      'Owned the product concept and interaction design, defined the gamification loops, and built the interactive front-end experience.',
    features: [
      'Focus sessions',
      'Gamification',
      'Progress tracking',
      'Productivity experience',
      'Interactive UI',
    ],
    github: '',
    demo: '',
    accent: '#fbbf24',
  },
]