import { cn } from '@/lib/utils'

type ProgressBarProps = {
  value: number
  max?: number
  className?: string
}

export const ProgressBar = ({
  value,
  max = 100,
  className = '',
}: ProgressBarProps) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div
      className={cn(
        'h-1.5 w-full rounded-full bg-transparent border border-brand-blue',
        className
      )}
    >
      <div
        className="h-full rounded-full bg-brand-blue transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}
