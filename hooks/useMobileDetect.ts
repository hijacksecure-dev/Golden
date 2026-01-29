'use client'

import { useState, useEffect } from 'react'

interface MobileDetect {
  isMobile: boolean
  isTouch: boolean
  isIOS: boolean
  isAndroid: boolean
}

export function useMobileDetect(): MobileDetect {
  const [device, setDevice] = useState<MobileDetect>({
    isMobile: false,
    isTouch: false,
    isIOS: false,
    isAndroid: false,
  })

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || ''
    
    // Check for touch capability
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    
    // Check for iOS
    const isIOS = /iPad|iPhone|iPod/.test(userAgent) || 
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    
    // Check for Android
    const isAndroid = /Android/.test(userAgent)
    
    // Check for mobile (broader check)
    const isMobile = isIOS || isAndroid || /webOS|BlackBerry|Opera Mini|IEMobile/.test(userAgent)

    setDevice({
      isMobile,
      isTouch,
      isIOS,
      isAndroid,
    })
  }, [])

  return device
}

// Hook to lock body scroll (useful for mobile menu)
export function useBodyScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (isLocked) {
      // Save current scroll position
      const scrollY = window.scrollY
      
      // Apply styles to lock scroll
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
      
      return () => {
        // Restore scroll position
        document.body.style.position = ''
        document.body.style.top = ''
        document.body.style.width = ''
        document.body.style.overflow = ''
        window.scrollTo(0, scrollY)
      }
    }
  }, [isLocked])
}
