import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none',
          {
            'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-soft hover:-translate-y-0.5 hover:from-primary-700 hover:to-primary-600 hover:shadow-lift active:translate-y-0':
              variant === 'default',
            'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-soft hover:-translate-y-0.5 hover:from-red-700 hover:to-red-600 hover:shadow-lift active:translate-y-0':
              variant === 'destructive',
            'border-2 border-primary-500 bg-white/70 text-primary-700 backdrop-blur-sm hover:-translate-y-0.5 hover:bg-primary-500 hover:text-white hover:shadow-soft active:translate-y-0':
              variant === 'outline',
            'bg-gradient-to-r from-secondary-600 to-secondary-500 text-white shadow-soft hover:-translate-y-0.5 hover:from-secondary-700 hover:to-secondary-600 hover:shadow-lift active:translate-y-0':
              variant === 'secondary',
            'text-neutral-700 hover:bg-primary-50 hover:text-primary-700':
              variant === 'ghost',
            'text-primary-700 underline-offset-4 hover:underline':
              variant === 'link',
          },
          {
            'h-10 py-2 px-5': size === 'default',
            'h-9 px-4 text-xs': size === 'sm',
            'h-12 px-8 text-base': size === 'lg',
            'h-10 w-10 px-0': size === 'icon',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
