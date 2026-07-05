import { useState, useEffect, memo } from 'react'

const PHRASES = [
  'Soluciones digitales a tu medida',
  'Facturación electrónica DGII',
  'E-commerce con WhatsApp',
  'Software empresarial a medida',
  'Páginas web que convierten',
]

const TYPE_MS = 52
const DELETE_MS = 32
const PAUSE_MS = 2400

/**
 * Hero eyebrow pill with cycling typewriter — matches LCS cyan/green aesthetic.
 */
export default memo(function HeroTypingBadge() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setText(PHRASES[0])
      setDeleting(false)
      return
    }

    const current = PHRASES[phraseIndex]
    let timeoutId

    if (!deleting && text.length < current.length) {
      timeoutId = setTimeout(() => {
        setText(current.slice(0, text.length + 1))
      }, TYPE_MS)
    } else if (!deleting && text.length === current.length) {
      timeoutId = setTimeout(() => setDeleting(true), PAUSE_MS)
    } else if (deleting && text.length > 0) {
      timeoutId = setTimeout(() => {
        setText(current.slice(0, text.length - 1))
      }, DELETE_MS)
    } else {
      setDeleting(false)
      setPhraseIndex((i) => (i + 1) % PHRASES.length)
    }

    return () => clearTimeout(timeoutId)
  }, [text, deleting, phraseIndex, reducedMotion])

  const activePhrase = reducedMotion ? PHRASES[0] : PHRASES[phraseIndex]

  return (
    <div
      className="hero-eyebrow"
      role="status"
      aria-label={activePhrase}
    >
      <span className="eyebrow-dot" aria-hidden="true" />
      <span className="hero-eyebrow-text">
        <span className="hero-eyebrow-typed">{text}</span>
        {!reducedMotion && <span className="hero-eyebrow-cursor" aria-hidden="true" />}
      </span>
    </div>
  )
})
