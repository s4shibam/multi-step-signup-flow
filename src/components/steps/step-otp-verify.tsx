import { useEffect, useState } from 'react'

import { OtpInput } from '@/components/ui/otp-input'
import type { TStepProps } from '@/types/form'

import { StepContainer } from './step-container'

export const StepOtpVerify = ({
  formData,
  errors,
  onUpdate,
  onBack,
  onContinue,
}: TStepProps) => {
  const [coolDown, setCoolDown] = useState(0)
  const [resent, setResent] = useState(false)

  useEffect(() => {
    if (coolDown <= 0) return
    const timer = setTimeout(() => setCoolDown(prev => prev - 1), 1000)
    return () => clearTimeout(timer)
  }, [coolDown])

  const handleResend = () => {
    if (coolDown > 0) return
    setResent(true)
    setCoolDown(30)
    setTimeout(() => setResent(false), 3000)
  }

  return (
    <StepContainer
      title={<p className="font-medium">OTP Verification</p>}
      onBack={onBack}
      onContinue={onContinue}
    >
      <div className="flex flex-col gap-5 w-fit">
        <OtpInput
          length={4}
          value={formData.otp}
          label="An OTP has been sent to your mobile number"
          labelClassName="text-sm"
          error={errors.otp}
          onChange={v => onUpdate('otp', v)}
        />

        <p className="text-right text-sm text-text-2">
          Did not receive OTP?{' '}
          <button
            type="button"
            onClick={handleResend}
            disabled={coolDown > 0}
            className="font-semibold text-brand-blue transition-opacity disabled:cursor-not-allowed disabled:opacity-50 hover:opacity-80 cursor-pointer"
          >
            {resent
              ? 'OTP Resent!'
              : coolDown > 0
                ? `Resend in ${coolDown}s`
                : 'Resend OTP'}
          </button>
        </p>
      </div>
    </StepContainer>
  )
}
