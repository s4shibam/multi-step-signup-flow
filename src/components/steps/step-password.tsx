import { PasswordInput } from '@/components/ui/password-input'
import type { TStepProps } from '@/types/form'

import { StepContainer } from './step-container'

export const StepPassword = ({
  formData,
  errors,
  onUpdate,
  onBack,
  onContinue,
  isLoading,
}: TStepProps) => (
  <StepContainer
    title={<p className="font-medium">Create Password for your account</p>}
    onBack={onBack}
    onContinue={onContinue}
    isLoading={isLoading}
  >
    <div className="flex flex-col gap-4">
      <PasswordInput
        id="password"
        label="Enter new password"
        placeholder="Enter new password"
        value={formData.password}
        hint="Must be atleast 6 characters"
        error={errors.password}
        onChange={e => onUpdate('password', e.target.value)}
      />
      <PasswordInput
        id="confirmPassword"
        label="Confirm password"
        placeholder="Confirm password"
        value={formData.confirmPassword}
        hint="Both passwords must match"
        error={errors.confirmPassword}
        onChange={e => onUpdate('confirmPassword', e.target.value)}
      />
    </div>
  </StepContainer>
)
