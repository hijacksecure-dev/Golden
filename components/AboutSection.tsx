'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { usePrefersReducedMotion, useIsDesktop } from '@/hooks/useMediaQuery'
import { fadeIn, fadeInUp, slideInLeft, slideInRight } from '@/lib/animations'
import { cn } from '@/lib/utils'

const BOOKING_URL = 'https://goldencutsrva.square.site/'

export function AboutSection() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const isDesktop = useIsDesktop()
  
  // Use simpler animations on mobile
  const imageVariants = prefersReducedMotion 
    ? fadeIn 
    : isDesktop 
      ? slideInLeft 
      : fadeInUp
      
  const textVariants = prefersReducedMotion 
    ? fadeIn 
    : isDesktop 
      ? slideInRight 
      : fadeInUp
  
  return (
    <section
      id="about"
      className={cn(
        'py-16 sm:py-20 lg:py-0',
        'bg-background'
      )}
    >
      <div className={cn(
        'max-w-7xl mx-auto',
        'lg:grid lg:grid-cols-2 lg:min-h-[600px]'
      )}>
        {/* Image Area */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className={cn(
            'relative',
            'h-[50vh] sm:h-[60vh] lg:h-full',
            'bg-dark',
            'overflow-hidden'
          )}
        >
          <Image
            src="/barber.png"
            alt="Golden Cuts RVA Barber"
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Subtle overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
        </motion.div>
        
        {/* Content Area */}
        <motion.div
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className={cn(
            'flex flex-col justify-center',
            'px-4 sm:px-6 lg:px-12 xl:px-16',
            'py-12 sm:py-16 lg:py-20'
          )}
        >
          <span className="font-sans text-sm font-semibold uppercase tracking-widest text-brass mb-4 block">
            The Vibe
          </span>
          
          <h2 className="font-serif text-section-mobile lg:text-section-desktop text-foreground mb-6">
            More Than a Haircut
          </h2>
          
          <div className="space-y-4 mb-8">
            <p className="font-sans text-muted leading-relaxed">
              At Golden Cuts RVA, we believe a great haircut is just the beginning. 
              Step into our shop and you&apos;ll find a space where classic barbering 
              meets modern style—a place where every detail matters.
            </p>
            
            <p className="font-sans text-muted leading-relaxed">
              Our skilled barbers bring years of experience and a genuine passion 
              for the craft. Whether you&apos;re after a crisp fade, a classic taper, 
              or a fresh new look, you&apos;ll leave looking and feeling 
              your absolute best.
            </p>
            
            <p className="font-sans text-muted leading-relaxed">
              Located in the heart of Glen Allen, we&apos;ve become the go-to destination 
              for Richmond&apos;s most discerning gentlemen. Come see what the buzz is about.
            </p>
          </div>
          
          <div>
            <Button
              href={BOOKING_URL}
              variant="primary"
              size="lg"
              fullWidthMobile
            >
              Book Your Experience
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
