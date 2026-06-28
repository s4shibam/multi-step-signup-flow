import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (
  ...inputs: Array<string | number | null | false | undefined>
) => {
  return twMerge(clsx(inputs))
}

export type TCountryCode = {
  name: string
  flag: string
  dialCode: string
  code: string
}

export const COUNTRY_CODES: TCountryCode[] = [
  { name: 'United States', flag: '🇺🇸', dialCode: '+1', code: 'US' },
  { name: 'Canada', flag: '🇨🇦', dialCode: '+1', code: 'CA' },
  { name: 'France', flag: '🇫🇷', dialCode: '+33', code: 'FR' },
  { name: 'United Kingdom', flag: '🇬🇧', dialCode: '+44', code: 'GB' },
  { name: 'Germany', flag: '🇩🇪', dialCode: '+49', code: 'DE' },
  { name: 'Brazil', flag: '🇧🇷', dialCode: '+55', code: 'BR' },
  { name: 'Australia', flag: '🇦🇺', dialCode: '+61', code: 'AU' },
  { name: 'Singapore', flag: '🇸🇬', dialCode: '+65', code: 'SG' },
  { name: 'Japan', flag: '🇯🇵', dialCode: '+81', code: 'JP' },
  { name: 'India', flag: '🇮🇳', dialCode: '+91', code: 'IN' },
]
