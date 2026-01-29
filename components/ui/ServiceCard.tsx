'use client'

import { cn } from '@/lib/utils'

interface ServiceCardProps {
  name: string
  price: string
  duration: string
  description?: string
  isSpecialty?: boolean
  className?: string
}

export function ServiceCard({
  name,
  price,
  duration,
  description,
  isSpecialty = false,
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        'relative p-5 md:p-6 lg:p-8',
        'border transition-all duration-200',
        // Touch interaction
        'active:scale-[0.98]',
        // Standard card styles
        !isSpecialty && [
          'bg-white border-border',
          'hover:border-brass hover:shadow-sm',
        ],
        // Specialty card styles (The Golden Experience)
        isSpecialty && [
          'bg-background-specialty border-2 border-brass',
          'shadow-brass-glow',
        ],
        className
      )}
    >
      {/* Signature badge for specialty card */}
      {isSpecialty && (
        <span className="absolute top-4 right-4 px-2 py-1 text-[10px] font-sans font-semibold uppercase tracking-widest text-brass bg-dark border border-brass">
          Signature
        </span>
      )}
      
      {/* Header: Name and Price */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3
          className={cn(
            'font-serif font-semibold',
            'text-lg md:text-xl',
            isSpecialty ? 'text-foreground-inverted' : 'text-foreground'
          )}
        >
          {name}
        </h3>
        <span
          className={cn(
            'font-sans font-semibold text-lg md:text-xl whitespace-nowrap',
            isSpecialty ? 'text-brass' : 'text-foreground'
          )}
        >
          {price}
        </span>
      </div>
      
      {/* Description */}
      {description && (
        <p
          className={cn(
            'font-sans text-sm leading-relaxed mb-3',
            isSpecialty ? 'text-foreground-inverted/80' : 'text-muted'
          )}
        >
          {description}
        </p>
      )}
      
      {/* Duration */}
      <div
        className={cn(
          'font-sans text-sm',
          isSpecialty ? 'text-brass' : 'text-muted'
        )}
      >
        {duration}
      </div>
    </div>
  )
}

export type { ServiceCardProps }
