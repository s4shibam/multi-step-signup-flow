import { ChevronDown } from 'lucide-react'

import { cn } from '@/lib/utils'

type SelectOption = {
  label: string
  value: string
}

type SelectProps = {
  id?: string
  label?: string
  name?: string
  placeholder?: string
  value?: string
  options: SelectOption[]
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  className?: string
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

export const Select = ({
  id,
  label,
  name,
  placeholder,
  value,
  options,
  hint,
  error,
  required = false,
  disabled = false,
  className = '',
  onChange,
}: SelectProps) => {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-lg text-text-2">
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      <div
        className={cn(
          'flex w-full items-center rounded-2xl border px-4 h-19 transition-all duration-200',
          'focus-within:ring-2',
          error
            ? 'border-danger/75 focus-within:ring-danger/10'
            : 'border-brand-blue focus-within:ring-brand-blue/10',
          disabled && 'cursor-not-allowed opacity-60',
          className
        )}
      >
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={cn(
            'flex-1 appearance-none bg-transparent h-full text-base outline-none disabled:cursor-not-allowed',
            !value && 'text-border'
          )}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map(opt => (
            <option key={opt.value} value={opt.value} className="text-text-6">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="ml-2 size-6 shrink-0 text-text-2" />
      </div>
      {error ? (
        <p className="text-xs text-danger ml-3">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-2 ml-3">{hint}</p>
      ) : null}
    </div>
  )
}
