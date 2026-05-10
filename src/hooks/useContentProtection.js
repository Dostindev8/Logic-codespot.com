import { useEffect } from 'react'

/**
 * Prevents casual content scraping: right-click, text selection shortcuts,
 * view-source, print, and DevTools keyboard shortcuts.
 * Note: determined users can always bypass client-side guards —
 * this deters casual copying, not professional scrapers.
 */
export function useContentProtection() {
  useEffect(() => {
    const onContextMenu = (e) => e.preventDefault()

    const onKeyDown = (e) => {
      const k = e.key.toLowerCase()
      const ctrl = e.ctrlKey || e.metaKey

      // Ctrl/Cmd: U (view-source), S (save), P (print), A (select-all)
      if (ctrl && ['u', 's', 'p', 'a'].includes(k)) {
        e.preventDefault()
        return
      }
      // F12
      if (e.key === 'F12') {
        e.preventDefault()
        return
      }
      // Ctrl+Shift+I / J / C  (DevTools panels)
      if (ctrl && e.shiftKey && ['i', 'j', 'c'].includes(k)) {
        e.preventDefault()
      }
    }

    const onDragStart   = (e) => e.preventDefault()
    const onSelectStart = (e) => {
      // Allow selection inside form controls
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable
      ) return
      e.preventDefault()
    }

    document.addEventListener('contextmenu',  onContextMenu,  { passive: false })
    document.addEventListener('keydown',       onKeyDown,      { passive: false })
    document.addEventListener('dragstart',     onDragStart,    { passive: false })
    document.addEventListener('selectstart',   onSelectStart,  { passive: false })

    return () => {
      document.removeEventListener('contextmenu',  onContextMenu)
      document.removeEventListener('keydown',       onKeyDown)
      document.removeEventListener('dragstart',     onDragStart)
      document.removeEventListener('selectstart',   onSelectStart)
    }
  }, [])
}
