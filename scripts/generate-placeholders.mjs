/**
 * Generates placeholder assets that ship with the site:
 *   public/resume.pdf   -> valid placeholder PDF (replace with the real resume)
 *   public/og-image.png -> 1200x630 social preview image (replace anytime)
 *
 * Run: node scripts/generate-placeholders.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC = path.join(__dirname, '..', 'public')

/* ------------------------------- resume.pdf ------------------------------ */
function generateResumePdf() {
  const content = [
    'BT /F2 28 Tf 72 716 Td (Sujeetha S.) Tj ET',
    'BT /F1 15 Tf 72 686 Td (Data Science x AI x Software Engineering) Tj ET',
    'BT /F1 12 Tf 72 652 Td (Placeholder resume. Replace public/resume.pdf with the final resume PDF.) Tj ET',
    'BT /F1 12 Tf 72 632 Td (Integrated M.Tech Data Science - VIT Vellore) Tj ET',
  ].join('\n')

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
  push('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>\nendobj\n')
  offsets[4] = offset
  push(`4 0 obj\n<< /Length ${Buffer.byteLength(content, 'binary')} >>\nstream\n${content}\nendstream\nendobj\n`)
  offsets[5] = offset; push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n')
  offsets[6] = offset; push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n')

  const xrefStart = offset
  let xref = 'xref\n0 7\n0000000000 65535 f \n'
  for (let i = 1; i <= 6; i++) {
    xref += String(offsets[i]).padStart(10, ' ') + ' 00000 n \n'
  }
  xref += `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`
  push(xref)

  fs.writeFileSync(path.join(PUBLIC, 'resume.pdf'), Buffer.concat(chunks))
  console.log('✓ public/resume.pdf generated')
}

/* ------------------------------ og-image.png ----------------------------- */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const t = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])))
  return Buffer.concat([len, t, data, crc])
}

function generateOgImage() {
  const W = 1200
  const H = 630
  const raw = Buffer.alloc(H * (W * 4 + 1))

  // Palette
  const top = [4, 6, 12]      // #04060c
  const bottom = [10, 16, 32] // #0a1020
  const glow = [79, 124, 255] // accent

  const gx = W * 0.5
  const gy = H * 0.22
  const gr = H * 1.05

  for (let y = 0; y < H; y++) {
    const rowStart = y * (W * 4 + 1)
    raw[rowStart] = 0 // filter: none
    const tv = y / (H - 1)
    for (let x = 0; x < W; x++) {
      const d = Math.sqrt((x - gx) ** 2 + (y - gy) ** 2) / gr
      const g = Math.max(0, 1 - d) ** 2 * 0.38
      const i = rowStart + 1 + x * 4
      raw[i] = Math.min(255, Math.round(top[0] + (bottom[0] - top[0]) * tv + glow[0] * g))
      raw[i + 1] = Math.min(255, Math.round(top[1] + (bottom[1] - top[1]) * tv + glow[1] * g))
      raw[i + 2] = Math.min(255, Math.round(top[2] + (bottom[2] - top[2]) * tv + glow[2] * g))
      raw[i + 3] = 255
    }
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(W, 0)
  ihdr.writeUInt32BE(H, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type RGBA

  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ])

  fs.writeFileSync(path.join(PUBLIC, 'og-image.png'), png)
  console.log('✓ public/og-image.png generated')
}

generateResumePdf()
generateOgImage()