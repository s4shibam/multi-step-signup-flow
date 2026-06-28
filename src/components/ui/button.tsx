import { Loader2 } from 'lucide-react'

import { cn } from '@/lib/utils'

type ButtonProps = {
  children: React.ReactNode
  variant?: 'primary' | 'outline'
  loading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  className?: string
  onClick?: () => void
}

export const Button = ({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  onClick,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        'flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 h-[49px] text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60',
        variant === 'primary' &&
          'border-2 border-brand-blue bg-brand-blue text-white hover:bg-brand-blue-300',
        variant === 'outline' &&
          'border-2 border-border bg-white text-brand-blue hover:bg-neutral-100',
        className
      )}
    >
      {loading && <Loader2 className="size-6 animate-spin" />}
      {children}
    </button>
  )
}
