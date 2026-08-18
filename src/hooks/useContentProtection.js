import { useEffect } from 'react'

/**
 * Deters casual copy/save of assets. This is not a security boundary —
 * real defense is CSP, HTTPS, and no secrets in the client bundle.
 */
export function useContentProtection() {
  useEffect(() => {
    const onContextMenu = (e) => {
      if (e.target.closest('a, button, input, textarea, video')) return
      e.preventDefault()
    }

    const onKeyDown = (e) => {
      const k = e.key.toLowerCase()
      const ctrl = e.ctrlKey || e.metaKey
      if (ctrl && ['s', 'p'].includes(k)) e.preventDefault()
    }

    const onDragStart = (e) => {
      if (e.target.tagName === 'IMG') e.preventDefault()
    }

    document.addEventListener('contextmenu', onContextMenu)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('dragstart', onDragStart)

    return () => {
      document.removeEventListener('contextmenu', onContextMenu)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('dragstart', onDragStart)
    }
  }, [])
}
