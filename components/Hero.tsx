'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { heroStagger, heroItem, fadeIn } from '@/lib/animations'
import { cn } from '@/lib/utils'

const BOOKING_URL = 'https://goldencutsrva.square.site/'

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion()
  
  const containerVariants = prefersReducedMotion ? fadeIn : heroStagger
  const itemVariants = prefersReducedMotion ? fadeIn : heroItem
  
  return (
    <section
      className={cn(
        'relative min-h-[100svh] w-full',
        'flex flex-col items-center justify-center',
        'px-4 sm:px-6 lg:px-8',
        'pt-24 pb-12 lg:pt-28 lg:pb-16',
        // Gradient background
        'bg-gradient-to-br from-dark via-background-specialty to-dark'
      )}
    >
      {/* Decorative overlay pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5A54E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Logo */}
        <motion.div
          variants={itemVariants}
          className="mb-8 lg:mb-12"
        >
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-72 lg:h-72 mx-auto">
            <Image
              src="/logo.png"
              alt="Golden Cuts RVA"
              fill
              className="object-contain"
              priority
            />
          </div>
        </motion.div>
        
        {/* Main headline */}
        <motion.h1
          variants={itemVariants}
          className={cn(
            'font-serif font-semibold',
            'text-hero-mobile lg:text-hero-desktop',
            'text-foreground-inverted',
            'mb-6 lg:mb-8',
            'leading-tight'
          )}
        >
          Looking Your Best
          <br />
          <span className="text-brass">Never Goes Out of Style.</span>
        </motion.h1>
        
        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className={cn(
            'font-sans font-light',
            'text-base sm:text-lg lg:text-xl',
            'text-foreground-inverted/80',
            'tracking-wide uppercase',
            'mb-10 lg:mb-12'
          )}
        >
          Richmond&apos;s Premier Barbershop
        </motion.p>
        
        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className={cn(
            'flex flex-col sm:flex-row',
            'items-center justify-center',
            'gap-4 sm:gap-6',
            'w-full sm:w-auto'
          )}
        >
          <Button
            href={BOOKING_URL}
            variant="primary"
            size="lg"
            fullWidthMobile
          >
            Book Now
          </Button>
          
          <Button
            href="#services"
            variant="outline"
            size="lg"
            fullWidthMobile
          >
            View Services
          </Button>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#gallery"
          className={cn(
            'flex flex-col items-center gap-2',
            'text-foreground-inverted/60 hover:text-brass',
            'transition-colors duration-200'
          )}
          aria-label="Scroll to gallery"
        >
          <span className="font-sans text-xs uppercase tracking-widest">
            Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
