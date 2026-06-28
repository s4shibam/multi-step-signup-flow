import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/lib/utils'

type PasswordInputProps = {
  id?: string
  label?: string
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

export const PasswordInput = ({
  id,
  label,
  name,
  placeholder,
  value,
  hint,
  error,
  required = false,
  disabled = false,
  className = '',
  onChange,
}: PasswordInputProps) => {
  const [show, setShow] = useState(false)

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm text-text-2">
          {label}
          {required && <span className="ml-0.5 text-danger">*</span>}
        </label>
      )}
      <div
        className={cn(
          'flex w-full items-center rounded-2xl border px-4 h-19',
          error ? 'border-danger/75' : 'border-brand-blue',
          disabled && 'cursor-not-allowed opacity-60',
          className
        )}
      >
        <input
          id={id}
          type={show ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 text-base text-text-6 placeholder:text-border outline-none disabled:cursor-not-allowed"
        />
        <button
          type="button"
          onClick={() => setShow(prev => !prev)}
          disabled={disabled}
          className="ml-2 text-brand-blue disabled:cursor-not-allowed"
        >
          {show ? <Eye className="size-6" /> : <EyeOff className="size-6" />}
        </button>
      </div>
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-2">{hint}</p>
      ) : null}
    </div>
  )
}
