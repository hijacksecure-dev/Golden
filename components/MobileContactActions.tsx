'use client'

import { Phone, MapPin, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

const PHONE_NUMBER = '+18045551234' // Update with actual number
const MAPS_URL = 'https://maps.google.com/?q=10971+W+Broad+St+Glen+Allen+VA+23060'
const BOOKING_URL = 'https://goldencutsrva.square.site/'

interface ActionButtonProps {
  href: string
  icon: React.ReactNode
  label: string
}

function ActionButton({ href, icon, label }: ActionButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        'flex flex-col items-center justify-center gap-1',
        'flex-1',
        'py-2',
        'text-foreground',
        'active:text-brass active:bg-background-cream',
        'transition-colors duration-150'
      )}
    >
      <span className="text-brass">{icon}</span>
      <span className="font-sans text-[10px] font-medium uppercase tracking-wider">
        {label}
      </span>
    </a>
  )
}

export function MobileContactActions() {
  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-30',
        'lg:hidden', // Hide on desktop
        'bg-white border-t border-border',
        'shadow-[0_-4px_20px_rgba(0,0,0,0.1)]'
      )}
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div className="flex items-stretch h-[60px]">
        <ActionButton
          href={`tel:${PHONE_NUMBER}`}
          icon={<Phone className="w-5 h-5" />}
          label="Call"
        />
        
        <div className="w-px bg-border" />
        
        <ActionButton
          href={MAPS_URL}
          icon={<MapPin className="w-5 h-5" />}
          label="Directions"
        />
        
        <div className="w-px bg-border" />
        
        <ActionButton
          href={BOOKING_URL}
          icon={<Calendar className="w-5 h-5" />}
          label="Book"
        />
      </div>
    </div>
  )
}
