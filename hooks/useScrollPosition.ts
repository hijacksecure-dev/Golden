'use client'

import { useState, useEffect } from 'react'

interface ScrollPosition {
  scrollY: number
  scrollX: number
  scrollDirection: 'up' | 'down' | null
}

export function useScrollPosition(threshold: number = 0): ScrollPosition {
  const [scrollPosition, setScrollPosition] = useState<ScrollPosition>({
    scrollY: 0,
    scrollX: 0,
    scrollDirection: null,
  })

  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    const updateScrollPosition = () => {
      const scrollY = window.scrollY
      const scrollX = window.scrollX
      const scrollDirection = scrollY > lastScrollY ? 'down' : scrollY < lastScrollY ? 'up' : null

      setScrollPosition({
        scrollY,
        scrollX,
        scrollDirection,
      })

      lastScrollY = scrollY
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollPosition)
        ticking = true
      }
    }

    // Set initial position
    setScrollPosition({
      scrollY: window.scrollY,
      scrollX: window.scrollX,
      scrollDirection: null,
    })

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [threshold])

  return scrollPosition
}

// Convenience hook for checking if scrolled past a threshold
export function useIsScrolled(threshold: number = 100): boolean {
  const { scrollY } = useScrollPosition()
  return scrollY > threshold
}
