'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Instagram, Facebook, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useBodyScrollLock } from '@/hooks/useMobileDetect'
import { menuOverlay, menuSlide, menuItems, menuItem } from '@/lib/animations'
import { cn } from '@/lib/utils'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const BOOKING_URL = 'https://goldencutsrva.square.site/'
const PHONE_NUMBER = '+18045551234' // Update with actual number

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  
  // Lock body scroll when menu is open
  useBodyScrollLock(isOpen)
  
  // Focus trap and escape key handling
  useEffect(() => {
    if (!isOpen) return
    
    // Focus close button when menu opens
    closeButtonRef.current?.focus()
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            variants={menuOverlay}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          
          {/* Menu Drawer */}
          <motion.nav
            ref={menuRef}
            variants={menuSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'fixed top-0 right-0 bottom-0 w-[85%] max-w-sm z-50 lg:hidden',
              'bg-dark shadow-2xl',
              'flex flex-col',
              'safe-area-inset-top'
            )}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Header with close button */}
            <div className="flex items-center justify-between p-4 border-b border-brass/20">
              <div className="relative h-10 w-24">
                <Image
                  src="/logo.png"
                  alt="Golden Cuts RVA"
                  fill
                  className="object-contain"
                />
              </div>
              <button
                ref={closeButtonRef}
                onClick={onClose}
                className={cn(
                  'p-2 min-w-[44px] min-h-[44px]',
                  'flex items-center justify-center',
                  'text-foreground-inverted hover:text-brass',
                  'transition-colors duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass'
                )}
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Menu Content */}
            <motion.div
              variants={menuItems}
              initial="hidden"
              animate="visible"
              className="flex-1 flex flex-col justify-center p-6"
            >
              {/* CTAs */}
              <motion.div variants={menuItem} className="space-y-4">
                <Button
                  href={BOOKING_URL}
                  variant="primary"
                  size="lg"
                  fullWidthMobile
                  onClick={onClose}
                >
                  Book Now
                </Button>
                
                <Button
                  href={`tel:${PHONE_NUMBER}`}
                  variant="outline"
                  size="lg"
                  fullWidthMobile
                  onClick={onClose}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </motion.div>
              
              {/* Social Links */}
              <motion.div
                variants={menuItem}
                className="flex items-center justify-center gap-6 pt-8 mt-8 border-t border-brass/20"
              >
                <a
                  href="https://instagram.com/goldencutsrva"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'p-3 min-w-[44px] min-h-[44px]',
                    'flex items-center justify-center',
                    'text-foreground-inverted/70 hover:text-brass',
                    'transition-colors duration-200'
                  )}
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="https://facebook.com/goldencutsrva"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'p-3 min-w-[44px] min-h-[44px]',
                    'flex items-center justify-center',
                    'text-foreground-inverted/70 hover:text-brass',
                    'transition-colors duration-200'
                  )}
                  aria-label="Follow us on Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
              </motion.div>
            </motion.div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}
