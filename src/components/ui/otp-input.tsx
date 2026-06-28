import { useRef } from 'react'

import { cn } from '@/lib/utils'

type OtpInputProps = {
  length?: number
  value: string
  label?: string
  hint?: string
  error?: string
  disabled?: boolean
  labelClassName?: string
  className?: string
  onChange: (value: string) => void
}

export const OtpInput = ({
  length = 4,
  value,
  label,
  hint,
  error,
  disabled = false,
  labelClassName = '',
  className = '',
  onChange,
}: OtpInputProps) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  const digits = Array.from({ length }, (_, i) => value[i] ?? '')

  const focusAt = (index: number) => {
    inputRefs.current[Math.min(Math.max(index, 0), length - 1)]?.focus()
  }

  const handleChange = (index: number, char: string) => {
    const digit = char.replace(/\D/g, '').slice(-1)
    const next = value.split('')
    next[index] = digit
    const updated = next.join('').slice(0, length)
    onChange(updated)
    if (digit) focusAt(index + 1)
  }

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        const next = value.split('')
        next[index] = ''
        onChange(next.join(''))
      } else {
        focusAt(index - 1)
      }
    } else if (e.key === 'ArrowLeft') {
      focusAt(index - 1)
    } else if (e.key === 'ArrowRight') {
      focusAt(index + 1)
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pasted = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, length)
    onChange(pasted)
    focusAt(pasted.length < length ? pasted.length : length - 1)
  }

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && (
        <p className={cn('text-lg text-text-2 ml-3', labelClassName)}>
          {label}
        </p>
      )}
      <div className="flex gap-10">
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={el => {
              inputRefs.current[i] = el
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            disabled={disabled}
            onChange={e => handleChange(i, e.target.value)}
            onKeyDown={e => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={e => e.target.select()}
            className={cn(
              'size-[70px] shrink-0 rounded-2xl border text-center text-2xl font-medium text-text-6 outline-none transition-all duration-200',
              'focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20',
              error ? 'border-danger/75' : 'border-brand-blue',
              disabled && 'cursor-not-allowed opacity-60'
            )}
          />
        ))}
      </div>
      {error ? (
        <p className="text-xs text-danger ml-3">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-2 ml-3">{hint}</p>
      ) : null}
    </div>
  )
}
