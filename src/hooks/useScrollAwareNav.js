import { useCallback, useEffect, useRef, useState } from 'react'

export const NAV_IDLE_MS = 1200
export const TOP_OFFSET = 8
export const SCROLL_DELTA = 2
export const HOTSPOT_PX = 32

/**
 * Scroll-aware navbar states: 'top' | 'scrolling' | 'idle'
 * - top: at page top, always visible
 * - scrolling: visible fixed while user scrolls
 * - idle: hidden after NAV_IDLE_MS of no scroll (revealed on scroll / hotspot / focus)
 */
export function useScrollAwareNav({ menuOpen = false, paused = false } = {}) {
  const [navState, setNavState] = useState('top')
  const stateRef = useRef('top')
  const idleTimer = useRef(null)
  const rafRef = useRef(null)
  const lastY = useRef(0)
  const pausedRef = useRef(paused)
  const menuOpenRef = useRef(menuOpen)

  pausedRef.current = paused
  menuOpenRef.current = menuOpen

  const setState = useCallback((next) => {
    if (stateRef.current === next) return
    stateRef.current = next
    setNavState(next)
  }, [])

  const clearIdle = useCallback(() => {
    if (idleTimer.current) {
      clearTimeout(idleTimer.current)
      idleTimer.current = null
    }
  }, [])

  const armIdle = useCallback(() => {
    clearIdle()
    if (menuOpenRef.current || pausedRef.current) return
    if (typeof window !== 'undefined' && window.scrollY <= TOP_OFFSET) {
      setState('top')
      return
    }
    idleTimer.current = setTimeout(() => {
      if (menuOpenRef.current || pausedRef.current) return
      if (window.scrollY <= TOP_OFFSET) {
        setState('top')
        return
      }
      setState('idle')
    }, NAV_IDLE_MS)
  }, [clearIdle, setState])

  const reveal = useCallback(() => {
    if (menuOpenRef.current) {
      setState('scrolling')
      clearIdle()
      return
    }
    const y = window.scrollY
    if (y <= TOP_OFFSET) {
      setState('top')
      clearIdle()
      return
    }
    setState('scrolling')
    armIdle()
  }, [armIdle, clearIdle, setState])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    lastY.current = window.scrollY

    const onScrollFrame = () => {
      rafRef.current = null
      const y = window.scrollY
      const delta = Math.abs(y - lastY.current)
      lastY.current = y

      if (menuOpenRef.current) {
        setState('scrolling')
        clearIdle()
        return
      }

      if (y <= TOP_OFFSET) {
        setState('top')
        clearIdle()
        return
      }

      if (delta >= SCROLL_DELTA) {
        setState('scrolling')
        armIdle()
      }
    }

    const onScroll = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(onScrollFrame)
    }

    const onActivity = () => reveal()

    const onKey = (e) => {
      const keys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ']
      if (keys.includes(e.key)) reveal()
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', onActivity, { passive: true })
    window.addEventListener('touchmove', onActivity, { passive: true })
    window.addEventListener('keydown', onKey)

    // initial
    if (window.scrollY <= TOP_OFFSET) setState('top')
    else setState('scrolling')

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', onActivity)
      window.removeEventListener('touchmove', onActivity)
      window.removeEventListener('keydown', onKey)
      clearIdle()
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [armIdle, clearIdle, reveal, setState])

  useEffect(() => {
    if (menuOpen) {
      clearIdle()
      setState('scrolling')
      return
    }
    if (typeof window !== 'undefined' && window.scrollY > TOP_OFFSET) {
      armIdle()
    }
  }, [menuOpen, armIdle, clearIdle, setState])

  useEffect(() => {
    if (paused) clearIdle()
    else if (!menuOpen && typeof window !== 'undefined' && window.scrollY > TOP_OFFSET) {
      armIdle()
    }
  }, [paused, menuOpen, armIdle, clearIdle])

  const visible = menuOpen || navState !== 'idle'

  return {
    navState,
    visible,
    reveal,
    pauseHide: () => {
      pausedRef.current = true
      clearIdle()
    },
    resumeHide: () => {
      pausedRef.current = false
      if (!menuOpenRef.current) armIdle()
    },
  }
}
