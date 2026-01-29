'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu } from 'lucide-react'
import { motion } from 'framer-motion'
import { useIsScrolled } from '@/hooks/useScrollPosition'
import { useIsDesktop } from '@/hooks/useMediaQuery'
import { MobileMenu } from '@/components/MobileMenu'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const BOOKING_URL = 'https://goldencutsrva.square.site/'

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const isScrolled = useIsScrolled(100)
  const isDesktop = useIsDesktop()
  
  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-40',
          'transition-all duration-300',
          // Mobile: Always solid background
          'bg-dark/95 backdrop-blur-sm',
          // Desktop: Transparent initially, glassmorphism on scroll
          isDesktop && !isScrolled && 'lg:bg-dark/80 lg:backdrop-blur-none',
          isDesktop && isScrolled && [
            'lg:bg-dark/95 lg:backdrop-blur-glass',
            'lg:border-b lg:border-brass/20',
            'lg:shadow-sm',
          ]
        )}
      >
        <nav
          className={cn(
            'flex items-center justify-between',
            'px-4 sm:px-6 lg:px-8',
            'h-20 lg:h-24',
            'max-w-7xl mx-auto'
          )}
        >
          {/* Logo */}
          <Link
            href="/"
            className="relative h-14 w-32 lg:h-16 lg:w-40"
          >
            <Image
              src="/logo.png"
              alt="Golden Cuts RVA"
              fill
              className="object-contain"
              priority
            />
          </Link>
          
          {/* Desktop Book Now Button */}
          <div className="hidden lg:block">
            <Button
              href={BOOKING_URL}
              variant="primary"
              size="md"
            >
              Book Now
            </Button>
          </div>
          
          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className={cn(
              'lg:hidden',
              'p-2 min-w-[44px] min-h-[44px]',
              'flex items-center justify-center',
              'text-foreground-inverted hover:text-brass',
              'transition-colors duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass'
            )}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>
      </motion.header>
      
      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  )
}
