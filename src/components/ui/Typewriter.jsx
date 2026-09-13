import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/useAppState'

const TYPE_MS = 55
const DELETE_MS = 28
const HOLD_MS = 1500
const GAP_MS = 340

/**
 * Rotating-phrase typewriter with a blinking caret.
 * Under prefers-reduced-motion it shows only the first phrase (static).
 * The full list is exposed to screen readers via an sr-only span.
 */
export default function Typewriter({ words, className = '', caretClassName = '' }) {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) {
      setText(words[0] ?? '')
      return
    }
    const current = words[index % words.length]
    let timer
    if (!deleting && text === current) {
      timer = setTimeout(() => setDeleting(true), HOLD_MS)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
    } else {
      timer = setTimeout(
        () => {
          setText((prev) =>
            deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
          )
        },
        deleting ? DELETE_MS : TYPE_MS
      )
    }
    return () => clearTimeout(timer)
  }, [text, deleting, index, words, reduced])

  return (
    <span className={className}>
      {text}
      <span className={`caret ${caretClassName}`} aria-hidden="true" />
      <span className="sr-only">{words.join(', ')}</span>
    </span>
  )
}
