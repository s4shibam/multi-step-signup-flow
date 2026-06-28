import type { TStepProps } from '@/types/form'

import { cn, COUNTRY_CODES } from '@/lib/utils'
import { Input } from '../ui/input'
import { Select } from '../ui/select'
import { StepContainer } from './step-container'

const COUNTRY_CODE_OPTIONS = COUNTRY_CODES.map(c => ({
  value: c.code,
  label: `${c.flag} ${c.dialCode}`,
}))

export const StepPhoneNumber = ({
  formData,
  errors,
  onUpdate,
  onBack,
  onContinue,
}: TStepProps) => (
  <StepContainer
    title={<p className="font-medium">OTP Verification</p>}
    onBack={onBack}
    onContinue={onContinue}
  >
    <div className="flex flex-col gap-1">
      <label className="text-sm text-text-2 ml-3" htmlFor="phone">
        Mobile Number
        <span className="ml-0.5 text-danger">*</span>
      </label>

      <div className="flex gap-5 w-full">
        <Select
          value={formData.countryCode}
          options={COUNTRY_CODE_OPTIONS}
          onChange={e => onUpdate('countryCode', e.target.value)}
          aria-label="Country code"
          className={cn(
            'w-28',
            errors.countryCode && 'border-danger/75 focus-within:ring-danger/10'
          )}
        />

        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={e => onUpdate('phone', e.target.value.replace(/\D/g, ''))}
          placeholder="Enter mobile number"
          error={errors.phone}
        />
      </div>
    </div>
  </StepContainer>
)
