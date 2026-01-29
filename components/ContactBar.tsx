'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { fadeIn, fadeInUp, staggerContainer, staggerItem } from '@/lib/animations'
import { cn } from '@/lib/utils'

// Form validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

// Business info
const businessInfo = {
  address: {
    street: '10971 W Broad St',
    city: 'Glen Allen',
    state: 'VA',
    zip: '23060',
  },
  phone: '+1 (804) 555-1234', // Placeholder
  mapsUrl: 'https://maps.google.com/?q=10971+W+Broad+St+Glen+Allen+VA+23060',
  hours: [
    { days: 'Sunday', time: 'Closed' },
    { days: 'Monday', time: 'Closed' },
    { days: 'Tuesday', time: '9:00am - 1:00pm, 1:30pm - 5:00pm' },
    { days: 'Wednesday', time: '12:00pm - 5:00pm' },
    { days: 'Thursday', time: '9:00am - 1:00pm, 1:30pm - 5:00pm' },
    { days: 'Friday', time: '9:00am - 1:00pm, 1:30pm - 5:00pm' },
    { days: 'Saturday', time: '9:00am - 2:00pm' },
  ],
}

export function ContactBar() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()
  
  const containerVariants = prefersReducedMotion ? fadeIn : staggerContainer
  const itemVariants = prefersReducedMotion ? fadeIn : staggerItem
  const headerVariants = prefersReducedMotion ? fadeIn : fadeInUp
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })
  
  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    
    // Simulate form submission (replace with actual API call)
    console.log('Form submitted:', data)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    reset()
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }
  
  return (
    <section
      id="contact"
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
            Get in Touch
          </span>
          <h2 className="font-serif text-section-mobile lg:text-section-desktop text-foreground">
            Contact Us
          </h2>
        </motion.div>
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className={cn(
            'grid gap-8 lg:gap-12',
            'grid-cols-1 lg:grid-cols-2'
          )}
        >
          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <div className="bg-white p-6 sm:p-8 border border-border">
              <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-6">
                Send Us a Message
              </h3>
              
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="text-brass text-4xl mb-4">✓</div>
                  <p className="font-sans text-foreground font-medium mb-2">
                    Thank you for your message!
                  </p>
                  <p className="font-sans text-muted text-sm">
                    We&apos;ll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <Input
                    label="Name"
                    placeholder="Your name"
                    error={errors.name?.message}
                    {...register('name')}
                  />
                  
                  <Input
                    label="Email"
                    type="email"
                    placeholder="your@email.com"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                  
                  <Textarea
                    label="Message"
                    placeholder="How can we help you?"
                    rows={4}
                    error={errors.message?.message}
                    {...register('message')}
                  />
                  
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidthMobile
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
          
          {/* Location & Hours */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Hours */}
            <div className="bg-white p-6 sm:p-8 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-brass" />
                <h3 className="font-serif text-xl text-foreground">
                  Hours
                </h3>
              </div>
              
              <div className="space-y-2">
                {businessInfo.hours.map((schedule) => (
                  <div
                    key={schedule.days}
                    className="flex justify-between items-start py-2 border-b border-border last:border-0 gap-4"
                  >
                    <span className="font-sans text-foreground font-medium min-w-[100px]">
                      {schedule.days}
                    </span>
                    <span className={cn(
                      'font-sans text-right',
                      schedule.time === 'Closed' ? 'text-muted' : 'text-brass'
                    )}>
                      {schedule.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Location */}
            <div className="bg-white p-6 sm:p-8 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-brass" />
                <h3 className="font-serif text-xl text-foreground">
                  Location
                </h3>
              </div>
              
              <address className="not-italic font-sans text-muted mb-6">
                {businessInfo.address.street}<br />
                {businessInfo.address.city}, {businessInfo.address.state} {businessInfo.address.zip}
              </address>
              
              <a
                href={businessInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-2',
                  'font-sans text-sm font-medium uppercase tracking-wider',
                  'text-brass hover:text-brass-dark',
                  'transition-colors duration-200'
                )}
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            
            {/* Phone */}
            <div className="bg-white p-6 sm:p-8 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="w-5 h-5 text-brass" />
                <h3 className="font-serif text-xl text-foreground">
                  Call Us
                </h3>
              </div>
              
              <a
                href={`tel:${businessInfo.phone.replace(/\D/g, '')}`}
                className={cn(
                  'font-sans text-lg text-foreground',
                  'hover:text-brass',
                  'transition-colors duration-200'
                )}
              >
                {businessInfo.phone}
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
