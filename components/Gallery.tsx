'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { fadeIn, fadeInUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

const galleryImages = [
  { src: '/haircut-1.png', alt: 'Classic taper haircut' },
  { src: '/haircut-2.png', alt: 'Precision fade with hard part' },
  { src: '/haircut-3.png', alt: 'Textured crop haircut' },
  { src: '/haircut-4.png', alt: 'Curly top fade' },
  { src: '/haircut-5.png', alt: 'Low fade haircut' },
]

export function Gallery() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const prefersReducedMotion = usePrefersReducedMotion()
  
  const headerVariants = prefersReducedMotion ? fadeIn : fadeInUp
  
  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }
  
  return (
    <section
      id="gallery"
      className={cn(
        'py-16 sm:py-20 lg:py-24',
        'bg-background'
      )}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-10 lg:mb-14 px-4 sm:px-6 lg:px-8"
        >
          <span className="font-sans text-sm font-semibold uppercase tracking-widest text-brass mb-4 block">
            Our Work
          </span>
          <h2 className="font-serif text-section-mobile lg:text-section-desktop text-foreground">
            Fresh Cuts, Every Time
          </h2>
        </motion.div>
        
        {/* Carousel Container */}
        <div className="relative">
          {/* Scroll Buttons - Desktop */}
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={cn(
              'hidden lg:flex',
              'absolute left-4 top-1/2 -translate-y-1/2 z-10',
              'w-12 h-12 items-center justify-center',
              'bg-white/90 backdrop-blur-sm rounded-full',
              'border border-border shadow-lg',
              'text-foreground hover:text-brass hover:border-brass',
              'transition-all duration-200',
              'disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-foreground disabled:hover:border-border'
            )}
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={cn(
              'hidden lg:flex',
              'absolute right-4 top-1/2 -translate-y-1/2 z-10',
              'w-12 h-12 items-center justify-center',
              'bg-white/90 backdrop-blur-sm rounded-full',
              'border border-border shadow-lg',
              'text-foreground hover:text-brass hover:border-brass',
              'transition-all duration-200',
              'disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:text-foreground disabled:hover:border-border'
            )}
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          
          {/* Scrollable Gallery */}
          <div
            ref={scrollRef}
            onScroll={checkScrollButtons}
            className={cn(
              'flex gap-4 sm:gap-6',
              'overflow-x-auto scroll-smooth',
              'px-4 sm:px-6 lg:px-16',
              'pb-4', // Space for scrollbar on desktop
              // Hide scrollbar on mobile, show on desktop
              'scrollbar-hide lg:scrollbar-default',
              // Snap points
              'snap-x snap-mandatory'
            )}
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className={cn(
                  'flex-shrink-0',
                  'w-[280px] sm:w-[320px] lg:w-[380px]',
                  'snap-center'
                )}
              >
                <div
                  className={cn(
                    'relative aspect-[3/4] overflow-hidden',
                    'border-2 border-border',
                    'transition-all duration-300',
                    'hover:border-brass hover:shadow-brass-glow'
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 380px"
                  />
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Mobile Scroll Indicator */}
          <div className="flex justify-center gap-2 mt-6 lg:hidden">
            {galleryImages.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-border"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
