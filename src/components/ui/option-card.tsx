import type { LucideIcon } from 'lucide-react'
import { Check } from 'lucide-react'

import { cn } from '@/lib/utils'

type OptionCardProps = {
  label: string
  value: string
  icon: LucideIcon
  selected?: boolean
  disabled?: boolean
  className?: string
  onSelect?: (value: string) => void
}

export const OptionCard = ({
  label,
  value,
  icon: Icon,
  selected = false,
  disabled = false,
  className = '',
  onSelect,
}: OptionCardProps) => {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(value)}
      disabled={disabled}
      className={cn(
        'flex w-full cursor-pointer items-center gap-4 rounded-2xl border px-5 h-19 text-left transition-all duration-200 drop-shadow-sm disabled:cursor-not-allowed disabled:opacity-60',
        selected
          ? 'border-brand-blue bg-white'
          : 'border-border bg-white hover:border-brand-blue-100',
        className
      )}
    >
      <Icon
        className={cn(
          'size-5 shrink-0 transition-colors duration-200',
          selected ? 'text-brand-blue' : 'text-text-5'
        )}
      />
      <span
        className={cn(
          'flex-1 text-base font-medium transition-colors duration-200',
          selected ? 'text-brand-blue' : 'text-text-5'
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          'flex size-6 shrink-0 items-center justify-center rounded-full transition-all duration-200',
          selected && 'bg-brand-blue'
        )}
      >
        {selected && <Check className="size-3.5 stroke-3 text-white" />}
      </span>
    </button>
  )
}
