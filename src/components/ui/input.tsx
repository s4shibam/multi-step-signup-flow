import { cn } from '@/lib/utils'

type InputProps = {
  id?: string
  label?: string
  type?: React.HTMLInputTypeAttribute
  name?: string
  placeholder?: string
  value?: string
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  className?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const Input = ({
  id,
  label,
  type = 'text',
  name,
  placeholder,
  value,
  hint,
  error,
  required = false,
  disabled = false,
  className = '',
  onChange,
}: InputProps) => {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm text-text-2">
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={cn(
          'w-full rounded-2xl border px-4 h-19 text-base text-text-6 placeholder:text-border outline-none disabled:cursor-not-allowed disabled:opacity-60',
          error ? 'border-danger/75' : 'border-brand-blue',
          className
        )}
      />
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-2">{hint}</p>
      ) : null}
    </div>
  )
}
