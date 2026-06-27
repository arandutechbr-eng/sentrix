import { motion, type HTMLMotionProps } from 'framer-motion'
import { forwardRef } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-tech-blue hover:bg-tech-blue-dark text-white shadow-lg shadow-tech-blue/25',
  secondary:
    'glass hover:bg-white/10 text-white border border-white/10',
  ghost: 'text-muted hover:text-white hover:bg-white/5',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', href, children, ...props }, ref) => {
    const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`

    if (href) {
      return (
        <motion.a
          href={href}
          className={classes}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {children}
        </motion.a>
      )
    }

    return (
      <motion.button
        ref={ref}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.button>
    )
  },
)

Button.displayName = 'Button'
