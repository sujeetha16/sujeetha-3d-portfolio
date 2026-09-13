/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SUJEETHA S. — PREMIUM ONE-PAGE RESUME GENERATOR
 *
 *  Produces public/resume.pdf (A4, vector text, ATS-readable, no images).
 *  Design: white background · deep-navy accents · Helvetica · strong hierarchy.
 *
 *  EDIT THE CONFIG BELOW (email / linkedin / phone / certifications),
 *  THEN RUN:  node scripts/generate-resume.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/* ──────────────────────────────── CONFIG ─────────────────────────────────── */
const CONFIG = {
  name: 'SUJEETHA S.',
  positioning: 'Data Science × AI × Software Engineering',

  // Professional & personal email (primary on resume):
  email: 'sujeethasubramani58@gmail.com',
  phone: '', // leave '' to hide
  github: 'github.com/sujeetha16',
  linkedin: 'linkedin.com/in/sujeetha-s', // TODO: confirm/replace handle
  portfolio: 'sujeetha16.github.io/sujeetha-3d-portfolio',

  // Verified certifications only — section stays hidden while this list is empty.
  certifications: [],
}

const SUMMARY =
  'Integrated M.Tech Data Science student at VIT Vellore working across artificial intelligence, ' +
  'machine learning, and software engineering — designing and building intelligent, data-driven ' +
  'systems end to end, from problem framing and architecture to ML-driven analysis, backend ' +
  'engineering, and usable interfaces.'

const EDUCATION = {
  school: 'Vellore Institute of Technology (VIT), Vellore',
  dates: '2024 – Present',
  degree: 'Integrated M.Tech in Data Science',
  cgpa: 'Current CGPA: 8.21 / 10',
  courseworkLabel: 'Relevant Coursework:',
  coursework:
    'Data Structures & Algorithms, Database Management Systems, Advanced DBMS, Machine Learning, ' +
    'Digital Logic & Computer Design, Microprocessors & Interfacing, Principles of Compiler Design, ' +
    'Data Communication & Networks, Internetworking with TCP/IP, Software Verification & Validation, ' +
    'Cloud Computing',
  xii: { label: 'Class XII (Senior Secondary)', value: '96%' },
}

const SKILLS = [
  ['Programming', 'Python, C++, R, SQL, JavaScript'],
  ['Data Science & AI', 'Machine Learning, Deep Learning, Data Analysis, Data Visualization, Predictive Modeling, Computer Vision'],
  ['Web & Backend', 'HTML, CSS, JavaScript, React, Flask, Streamlit, Node.js, REST APIs'],
  ['Databases', 'MySQL, SQLite, MongoDB'],
  ['Libraries & Frameworks', 'NumPy, Pandas, Matplotlib, Scikit-learn, Chart.js'],
  ['Developer Tools', 'Git, GitHub, VS Code, GitHub Desktop'],
  ['Cloud', 'AWS'],
  ['Computer Science', 'Data Structures & Algorithms, Database Management Systems, Computer Networks, Software Engineering, Cloud Computing'],
]

const PROJECTS = [
  {
    title: 'CrimeSense — Crime Hotspot Analysis & Proximity Alert System',
    tech: 'Python · Flask · Machine Learning · Data Analysis · REST APIs',
    bullets: [
      'Engineered a Flask backend for crime-data processing with a modular routes–services–models architecture.',
      'Implemented hotspot identification and proximity-based analysis to flag potentially high-risk areas.',
      'Explored machine-learning and data-driven techniques to identify patterns in crime data, enabling location-aware safety insights.',
    ],
  },
  {
    title: 'Smart Wi-Fi Bandwidth Sharing Using Game Theory',
    tech: 'Python · Flask · MySQL · Bootstrap · Chart.js · Game Theory',
    bullets: [
      'Designed a game-theoretic bandwidth-allocation model that treats users as strategic agents competing for shared resources.',
      'Developed a Flask backend with MySQL persistence and an allocation dashboard visualized through Chart.js.',
      'Analyzed fairness, strategic behavior, and resource-optimization trade-offs in bandwidth distribution.',
    ],
  },
  {
    title: 'Smart Farming System',
    tech: 'Python · Deep Learning · Weather API · Sensors · Data Analysis',
    bullets: [
      'Integrated weather-API information and environmental sensor data into a unified monitoring pipeline.',
      'Explored deep-learning-based image analysis to support crop-health assessment and data-driven farming decisions.',
      'Presented the system at the Industry Academia Conclave (IAC 2025) at VIT.',
    ],
  },
  {
    title: 'Blood Donation Service System',
    tech: 'Flask · SQLite · HTML · CSS · JavaScript',
    bullets: [
      'Built a donor–recipient platform covering registration, blood-group search, requests, emergency alerts, and rare-blood tagging.',
      'Designed verification workflows applying Software Verification & Validation principles to keep donor records reliable.',
    ],
  },
  {
    title: 'FocusVerse / FocusFlow — Gamified Study Platform',
    tech: 'HTML · CSS · JavaScript · UI/UX',
    bullets: [
      'Designed a gamified study experience with focus sessions, productivity tracking, and a progress-oriented student interface.',
    ],
  },
]

const EXPERIENCE = {
  org: 'Industry Academia Conclave (IAC) 2025 — VIT Vellore',
  role: 'Project Participant',
  project: 'Smart Farming System',
  bullet:
    'Presented an intelligent-agriculture project combining machine learning, environmental sensing, weather data, and image-based analysis.',
}

const ACHIEVEMENTS = [
  'Participated in the Industry Academia Conclave (IAC 2025) at VIT with the Smart Farming System project.',
]

const INTERESTS =
  'Artificial Intelligence · Machine Learning · Data Science · Intelligent Systems · Software ' +
  'Engineering · Computer Vision · Optimization · Cloud Computing · Full-Stack Development'

/* ─────────────────────────── GEOMETRY & PALETTE ──────────────────────────── */
const PAGE = { w: 595.28, h: 841.89 } // A4
const M = { left: 46, right: 46, top: 42, bottom: 42 }
const CW = PAGE.w - M.left - M.right // content width

const NAVY = [0.08, 0.19, 0.36] // #14305C — headings / name
const INK = [0.15, 0.18, 0.23] // #262E3B — body
const MUTED = [0.38, 0.43, 0.5] // #616E80 — secondary
const SLATE = [0.29, 0.38, 0.53] // #4A6187 — positioning line
const RULE = [0.82, 0.86, 0.91] // hairlines
const cs = (c) => `${c[0]} ${c[1]} ${c[2]}`

/* ───────────────────────── FONT WIDTH TABLES (/1000) ─────────────────────── */
const H = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, "'": 191,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556,
  '@': 1015, A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722,
  I: 278, J: 500, K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722,
  S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611, '[': 278,
  '\\': 278, ']': 278, '^': 469, _: 556, '`': 333, a: 556, b: 556, c: 500, d: 556,
  e: 556, f: 278, g: 556, h: 556, i: 222, j: 222, k: 500, l: 222, m: 833, n: 556,
  o: 556, p: 556, q: 556, r: 333, s: 500, t: 278, u: 556, v: 500, w: 722, x: 500,
  y: 500, z: 500, '{': 334, '|': 260, '}': 334, '~': 584,
  '\u2013': 556, '\u2014': 1000, '\u2022': 350, '\u00D7': 584, '\u00B7': 278,
  '\u2019': 222, '\u2018': 222, '\u201C': 333, '\u201D': 333,
}
const HB = {
  ' ': 278, '!': 333, '"': 474, '#': 556, '$': 556, '%': 889, '&': 722, "'": 238,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 333, ';': 333, '<': 584, '=': 584, '>': 584, '?': 611,
  '@': 975, A: 722, B: 722, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722,
  I: 278, J: 556, K: 722, L: 611, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722,
  S: 667, T: 611, U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611, '[': 333,
  '\\': 278, ']': 333, '^': 584, _: 556, '`': 333, a: 556, b: 611, c: 556, d: 611,
  e: 556, f: 333, g: 611, h: 611, i: 278, j: 278, k: 556, l: 278, m: 889, n: 611,
  o: 611, p: 611, q: 611, r: 389, s: 556, t: 333, u: 611, v: 556, w: 778, x: 556,
  y: 556, z: 500, '{': 389, '|': 280, '}': 389, '~': 584,
  '\u2013': 556, '\u2014': 1000, '\u2022': 350, '\u00D7': 584, '\u00B7': 278,
  '\u2019': 238, '\u2018': 238, '\u201C': 500, '\u201D': 500,
}

const FONTS = { reg: 'F1', bold: 'F2', ital: 'F3' }
const TABLES = { F1: H, F2: HB, F3: H }

function strWidth(str, font, size) {
  const t = TABLES[font]
  let w = 0
  for (const ch of str) w += (t[ch] ?? 556) / 1000
  return w * size
}

/* ─────────────────────────── CONTENT STREAM BUILDERS ─────────────────────── */
const WINANSI = {
  '\u2013': '\u0096', '\u2014': '\u0097', '\u2022': '\u0095',
  '\u2019': '\u0092', '\u2018': '\u0091', '\u201C': '\u0093', '\u201D': '\u0094',
}
const toWinAnsi = (s) =>
  s.replace(/[\u2013\u2014\u2022\u2019\u2018\u201C\u201D]/g, (m) => WINANSI[m])
const esc = (s) =>
  toWinAnsi(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')

const ops = []
let y = PAGE.h - M.top

const text = (x, yy, str, font = 'F1', size = 9.1, color = INK) => {
  ops.push(`BT /${font} ${size} Tf ${cs(color)} rg 1 0 0 1 ${x.toFixed(2)} ${yy.toFixed(2)} Tm (${esc(str)}) Tj ET`)
}
const textRight = (xr, yy, str, font, size, color) =>
  text(xr - strWidth(str, font, size), yy, str, font, size, color)
const textCenter = (yy, str, font, size, color) =>
  text((PAGE.w - strWidth(str, font, size)) / 2, yy, str, font, size, color)

const rectFill = (x, yy, w, h, color) =>
  ops.push(`${cs(color)} rg ${x.toFixed(2)} ${yy.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`)
const hline = (x1, x2, yy, color = RULE, lw = 0.7) =>
  ops.push(`${cs(color)} RG ${lw} w ${x1.toFixed(2)} ${yy.toFixed(2)} m ${x2.toFixed(2)} ${yy.toFixed(2)} l S`)

/** Greedy word-wrap over mixed-style segments. Returns new y. */
function wrapSegments(segs, x, yy, maxW, hang = 0, leading = 11.2) {
  const words = []
  for (const seg of segs) {
    for (const wd of seg.text.split(' ')) {
      if (wd === '') continue
      words.push({ t: wd, f: seg.font, s: seg.size, c: seg.color })
    }
  }
  const spaceW = (f, s) => strWidth(' ', f, s)
  let line = []
  let lw = 0
  let cx = x
  let cy = yy
  const flush = () => {
    if (!line.length) return
    let tx = cx
    for (let i = 0; i < line.length; i++) {
      const w = line[i]
      text(tx, cy, w.t, w.f, w.s, w.c)
      tx += strWidth(w.t, w.f, w.s) + (i < line.length - 1 ? spaceW(w.f, w.s) : 0)
    }
    cy -= leading
    cx = x + hang
    line = []
    lw = 0
  }
  for (let i = 0; i < words.length; i++) {
    const wd = words[i]
    const wWid = strWidth(wd.t, wd.f, wd.s)
    const sp = line.length ? spaceW(line[line.length - 1].f, line[line.length - 1].s) : 0
    if (line.length && lw + sp + wWid > maxW - (cx - x)) flush()
    line.push(wd)
    lw += (line.length > 1 ? sp : 0) + wWid
  }
  flush()
  return cy + leading // y of last drawn baseline
}

/** Single-style wrapped paragraph with optional bullet prefix. */
function para(textStr, yy, { size = 9.0, leading = 11.2, color = INK, font = 'F1', bullet = false, hang = 11 } = {}) {
  const segs = bullet ? [{ text: '•', font, size, color: NAVY }, { text: ' ' + textStr, font, size, color }] : [{ text: textStr, font, size, color }]
  return wrapSegments(segs, M.left, yy, CW, bullet ? hang : 0, leading)
}

/** Section heading: uppercase navy title + accent bar + hairline. */
function heading(title) {
  y -= 16
  text(M.left, y, title.toUpperCase(), 'F2', 10.2, NAVY)
  const tw = strWidth(title.toUpperCase(), 'F2', 10.2)
  rectFill(M.left, y - 3.6, Math.min(28, tw), 1.9, NAVY)
  hline(M.left + Math.min(28, tw) + 7, PAGE.w - M.right, y - 2.7)
  y -= 15.5
}

/* ──────────────────────────────── HEADER ─────────────────────────────────── */
textCenter(y, CONFIG.name, 'F2', 22.5, NAVY)
y -= 16
textCenter(y, CONFIG.positioning, 'F1', 10.4, SLATE)
y -= 14

const contacts = [CONFIG.email, CONFIG.github, CONFIG.linkedin, CONFIG.portfolio].filter(Boolean)
const contactLine = contacts.join('   ·   ')
if (strWidth(contactLine, 'F1', 8.8) <= CW) {
  textCenter(y, contactLine, 'F1', 8.8, MUTED)
  y -= 13
} else {
  y = para(contacts.join('   ·   '), y, { size: 8.8, leading: 11.2, color: MUTED }) - 2
}
if (CONFIG.phone) {
  textCenter(y, CONFIG.phone, 'F1', 8.8, MUTED)
  y -= 13
}

// Header rules: centered accent bar + full hairline
rectFill(PAGE.w / 2 - 16, y - 1, 32, 2.2, NAVY)
hline(M.left, PAGE.w - M.right, y - 7)
y -= 20

/* ─────────────────────────────── SUMMARY ─────────────────────────────────── */
heading('Professional Summary')
y = para(SUMMARY, y, { size: 9.7, leading: 12.7 })

/* ────────────────────────────── EDUCATION ────────────────────────────────── */
heading('Education')
text(M.left, y, EDUCATION.school, 'F2', 10.2, INK)
textRight(PAGE.w - M.right, y, EDUCATION.dates, 'F1', 8.8, MUTED)
y -= 12.6
text(M.left, y, EDUCATION.degree, 'F1', 9.6, INK)
{
  const dW = strWidth(EDUCATION.degree, 'F1', 9.6)
  text(M.left + dW + 11, y, EDUCATION.cgpa, 'F2', 9.0, NAVY)
}
y -= 12.8
y = wrapSegments(
  [
    { text: EDUCATION.courseworkLabel + ' ', font: 'F2', size: 8.9, color: NAVY },
    { text: EDUCATION.coursework, font: 'F1', size: 8.9, color: MUTED },
  ],
  M.left, y, CW, 0, 11.8
)
y -= 14
text(M.left, y, EDUCATION.xii.label, 'F2', 9.6, INK)
{
  const lW = strWidth(EDUCATION.xii.label, 'F2', 9.6)
  text(M.left + lW + 9, y, '—  ' + EDUCATION.xii.value, 'F1', 9.6, INK)
}
y -= 4

/* ───────────────────────── TECHNICAL SKILLS ──────────────────────────────── */
heading('Technical Skills')
for (const [label, items] of SKILLS) {
  y = wrapSegments(
    [
      { text: label + ':  ', font: 'F2', size: 9.4, color: NAVY },
      { text: items, font: 'F1', size: 9.4, color: INK },
    ],
    M.left, y, CW, 0, 12.4
  )
  y -= 4.6
}
y += 1.4

/* ─────────────────────────── SELECTED PROJECTS ───────────────────────────── */
heading('Selected Projects')
for (const p of PROJECTS) {
  const tW = strWidth(p.title, 'F2', 10.2)
  const kW = strWidth(p.tech, 'F3', 8.5)
  if (tW + kW + 16 <= CW) {
    text(M.left, y, p.title, 'F2', 10.2, NAVY)
    textRight(PAGE.w - M.right, y, p.tech, 'F3', 8.5, MUTED)
    y -= 12.8
  } else {
    text(M.left, y, p.title, 'F2', 10.2, NAVY)
    y -= 11.8
    text(M.left, y, p.tech, 'F3', 8.5, MUTED)
    y -= 12.4
  }
  for (const b of p.bullets) {
    y = para(b, y, { size: 9.4, leading: 12.3, bullet: true })
  }
  y -= 8
}

/* ──────────────────── EXPERIENCE / PROJECT PARTICIPATION ─────────────────── */
heading('Experience · Project Participation')
text(M.left, y, EXPERIENCE.org, 'F2', 10.0, INK)
textRight(PAGE.w - M.right, y, EXPERIENCE.role, 'F1', 8.8, MUTED)
y -= 12.4
text(M.left, y, EXPERIENCE.project, 'F3', 9.3, SLATE)
y -= 12.6
y = para(EXPERIENCE.bullet, y, { size: 9.4, leading: 12.3, bullet: true })
y -= 2

/* ──────────────────────────── ACHIEVEMENTS ───────────────────────────────── */
heading('Achievements')
for (const a of ACHIEVEMENTS) y = para(a, y, { size: 9.4, leading: 12.3, bullet: true })
y -= 2

/* ──────────────────────── CERTIFICATIONS (optional) ──────────────────────── */
if (CONFIG.certifications.length) {
  heading('Certifications')
  for (const c of CONFIG.certifications) y = para(c, y, { size: 9.4, leading: 12.3, bullet: true })
  y -= 2
}

/* ─────────────────────────── AREAS OF INTEREST ───────────────────────────── */
heading('Areas of Interest')
y = para(INTERESTS, y, { size: 9.4, leading: 12.3 })

/* ───────────────────────────── ASSEMBLE PDF ──────────────────────────────── */
if (y < M.bottom) {
  console.warn(`⚠ Content overflows one page by ${(M.bottom - y).toFixed(1)}pt — trim copy.`)
} else {
  console.log(`✓ One-page fit confirmed (${(y - M.bottom).toFixed(1)}pt spare).`)
}

const content = ops.join('\n')

const chunks = []
let offset = 0
const offsets = {}
const push = (str) => {
  const buf = Buffer.from(str, 'binary')
  chunks.push(buf)
  offset += buf.length
}

push('%PDF-1.4\n')
offsets[1] = offset; push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
offsets[2] = offset; push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n')
offsets[3] = offset
push('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> /Contents 4 0 R >>\nendobj\n')
offsets[4] = offset
push(`4 0 obj\n<< /Length ${Buffer.byteLength(content, 'binary')} >>\nstream\n${content}\nendstream\nendobj\n`)
offsets[5] = offset; push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n')
offsets[6] = offset; push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n')
offsets[7] = offset; push('7 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>\nendobj\n')

const xrefStart = offset
let xref = 'xref\n0 8\n0000000000 65535 f \n'
for (let i = 1; i <= 7; i++) xref += String(offsets[i]).padStart(10, ' ') + ' 00000 n \n'
xref += `trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`
push(xref)

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'resume.pdf')
fs.writeFileSync(OUT, Buffer.concat(chunks))
console.log(`✓ ${path.relative(process.cwd(), OUT)} written (${Buffer.concat(chunks).length} bytes)`)