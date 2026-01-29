'use client'

import { forwardRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidthMobile?: boolean
  href?: string
  children: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidthMobile = false,
      href,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      // Base styles
      'inline-flex items-center justify-center font-sans font-semibold uppercase tracking-wider',
      'transition-all duration-200 ease-out',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      // Touch target minimum
      'min-h-[44px]',
      // Active state for mobile (replaces hover)
      'active:scale-[0.98]',
      
      // Variant styles
      variant === 'primary' && [
        'bg-brass text-dark border-2 border-brass',
        'hover:shadow-brass-glow hover:scale-105',
        'active:bg-brass-dark active:border-brass-dark',
      ],
      variant === 'outline' && [
        'bg-transparent text-brass border-2 border-brass',
        'hover:bg-brass hover:text-dark',
        'active:bg-brass-dark active:border-brass-dark active:text-dark',
      ],
      variant === 'ghost' && [
        'bg-transparent text-foreground border-none',
        'hover:underline hover:underline-offset-4',
        'active:opacity-70',
      ],
      
      // Size styles
      size === 'sm' && 'px-4 py-2 text-xs min-h-[36px]',
      size === 'md' && 'px-6 py-3 text-sm',
      size === 'lg' && 'px-8 py-4 text-sm min-h-[52px]',
      
      // Full width on mobile
      fullWidthMobile && 'w-full sm:w-auto',
      
      className
    )

    // If href is provided, render as Link
    if (href) {
      return (
        <Link href={href} className={baseStyles}>
          {children}
        </Link>
      )
    }

    return (
      <button
        ref={ref}
        className={baseStyles}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
export type { ButtonProps }
