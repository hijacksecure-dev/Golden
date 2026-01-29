'use client'

import { motion } from 'framer-motion'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { staggerContainer, staggerItem, fadeIn, fadeInUp } from '@/lib/animations'
import { cn } from '@/lib/utils'

// Service data from PRD Appendix A (without The Golden Experience)
const services = [
  {
    name: 'Adult Haircut',
    price: '$35.00',
    duration: '30 min',
    description: 'Precision cut with clippers and shears, styled to finish.',
    isSpecialty: false,
  },
  {
    name: 'Haircut & Goatee Trim',
    price: '$40.00',
    duration: '30 min',
    description: 'Full haircut with detailed goatee shaping and cleanup.',
    isSpecialty: false,
  },
  {
    name: 'Haircut & Beard Trim',
    price: '$50.00',
    duration: '45 min',
    description: 'Complete haircut with full beard sculpting and conditioning.',
    isSpecialty: false,
  },
  {
    name: 'Haircut, Shampoo & Condition',
    price: '$45.00',
    duration: '45 min',
    description: 'Premium cut with relaxing shampoo and conditioning treatment.',
    isSpecialty: false,
  },
  {
    name: "Kids' Haircut",
    price: '$30.00',
    duration: '30 min',
    description: 'For ages 12 and under. Patient, kid-friendly service.',
    isSpecialty: false,
  },
  {
    name: 'Beard Trim',
    price: '$25.00',
    duration: '15 min',
    description: 'Shape, line up, and detail your beard to perfection.',
    isSpecialty: false,
  },
  {
    name: 'Shampoo & Condition',
    price: '$15.00',
    duration: '15 min',
    description: 'Refreshing scalp treatment with premium products.',
    isSpecialty: false,
  },
]

export function ServiceGrid() {
  const prefersReducedMotion = usePrefersReducedMotion()
  
  const containerVariants = prefersReducedMotion ? fadeIn : staggerContainer
  const itemVariants = prefersReducedMotion ? fadeIn : staggerItem
  const headerVariants = prefersReducedMotion ? fadeIn : fadeInUp
  
  return (
    <section
      id="services"
      className={cn(
        'py-16 sm:py-20 lg:py-24',
        'px-4 sm:px-6 lg:px-8',
        'bg-background-cream'
      )}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="font-sans text-sm font-semibold uppercase tracking-widest text-brass mb-4 block">
            Our Services
          </span>
          <h2 className="font-serif text-section-mobile lg:text-section-desktop text-foreground mb-4">
            The Menu
          </h2>
          <p className="font-sans text-muted max-w-2xl mx-auto">
            From classic cuts to beard grooming, every service is crafted with precision and care.
          </p>
        </motion.div>
        
        {/* Service Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className={cn(
            'grid gap-4 md:gap-6 lg:gap-8',
            'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          )}
        >
          {services.map((service) => (
            <motion.div key={service.name} variants={itemVariants}>
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
