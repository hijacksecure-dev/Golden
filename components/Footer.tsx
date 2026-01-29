'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

const BOOKING_URL = 'https://goldencutsrva.square.site/'

// Business info
const businessInfo = {
  name: 'Golden Cuts RVA',
  address: {
    street: '10971 W Broad St',
    city: 'Glen Allen',
    state: 'VA',
    zip: '23060',
  },
  phone: '+1 (804) 555-1234',
  email: 'info@goldencutsrva.com',
  mapsUrl: 'https://maps.google.com/?q=10971+W+Broad+St+Glen+Allen+VA+23060',
  social: {
    instagram: 'https://instagram.com/goldencutsrva',
    facebook: 'https://facebook.com/goldencutsrva',
  },
  hours: [
    { days: 'Sun - Mon', time: 'Closed' },
    { days: 'Tuesday', time: '9am-1pm, 1:30-5pm' },
    { days: 'Wednesday', time: '12pm-5pm' },
    { days: 'Thu - Fri', time: '9am-1pm, 1:30-5pm' },
    { days: 'Saturday', time: '9am-2pm' },
  ],
}

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
  { label: 'Book Now', href: BOOKING_URL },
]

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className={cn(
      'bg-dark text-foreground-inverted',
      // Add padding for mobile contact bar
      'pb-[calc(60px+env(safe-area-inset-bottom))] lg:pb-0'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className={cn(
          'py-12 lg:py-16',
          'grid gap-10 lg:gap-8',
          'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
          'text-center md:text-left'
        )}>
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <div className="relative h-16 w-40 mx-auto md:mx-0">
                <Image
                  src="/logo.png"
                  alt="Golden Cuts RVA"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            
            <p className="font-sans text-sm text-foreground-inverted/70 max-w-xs mx-auto md:mx-0">
              Richmond&apos;s premier barbershop. Where classic meets modern, 
              and every cut is crafted with precision.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center justify-center md:justify-start gap-4">
              <a
                href={businessInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'p-2 min-w-[44px] min-h-[44px]',
                  'flex items-center justify-center',
                  'text-foreground-inverted/70 hover:text-brass',
                  'transition-colors duration-200'
                )}
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={businessInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'p-2 min-w-[44px] min-h-[44px]',
                  'flex items-center justify-center',
                  'text-foreground-inverted/70 hover:text-brass',
                  'transition-colors duration-200'
                )}
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links & Hours */}
          <div className="grid grid-cols-2 gap-8">
            {/* Navigation */}
            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-brass mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={cn(
                        'font-sans text-sm text-foreground-inverted/70',
                        'hover:text-brass',
                        'transition-colors duration-200'
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Hours */}
            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-brass mb-4">
                Hours
              </h3>
              <ul className="space-y-2">
                {businessInfo.hours.map((schedule) => (
                  <li
                    key={schedule.days}
                    className="font-sans text-xs text-foreground-inverted/70"
                  >
                    <span className="block font-medium">{schedule.days}</span>
                    <span className={schedule.time === 'Closed' ? '' : 'text-brass'}>
                      {schedule.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-brass mb-4">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={businessInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'flex items-start gap-3',
                    'justify-center md:justify-start',
                    'font-sans text-sm text-foreground-inverted/70',
                    'hover:text-brass',
                    'transition-colors duration-200'
                  )}
                >
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    {businessInfo.address.street}<br />
                    {businessInfo.address.city}, {businessInfo.address.state} {businessInfo.address.zip}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${businessInfo.phone.replace(/\D/g, '')}`}
                  className={cn(
                    'flex items-center gap-3',
                    'justify-center md:justify-start',
                    'font-sans text-sm text-foreground-inverted/70',
                    'hover:text-brass',
                    'transition-colors duration-200'
                  )}
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>{businessInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${businessInfo.email}`}
                  className={cn(
                    'flex items-center gap-3',
                    'justify-center md:justify-start',
                    'font-sans text-sm text-foreground-inverted/70',
                    'hover:text-brass',
                    'transition-colors duration-200'
                  )}
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>{businessInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className={cn(
          'py-6',
          'border-t border-foreground-inverted/10',
          'text-center'
        )}>
          <p className="font-sans text-xs text-foreground-inverted/50">
            &copy; {currentYear} {businessInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
