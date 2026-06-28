import { Input } from '@/components/ui/input'
import type { TStepProps } from '@/types/form'

import { StepContainer } from './step-container'

export const StepName = ({
  formData,
  errors,
  onUpdate,
  onBack,
  onContinue,
}: TStepProps) => (
  <StepContainer
    title={<p className="font-medium">What is your name?</p>}
    onBack={onBack}
    onContinue={onContinue}
  >
    <div className="flex flex-col gap-4">
      <Input
        id="firstName"
        label="First Name"
        placeholder="Oliver"
        value={formData.firstName}
        error={errors.firstName}
        onChange={e => onUpdate('firstName', e.target.value)}
      />
      <Input
        id="lastName"
        label="Last Name"
        placeholder="Last Name"
        value={formData.lastName}
        error={errors.lastName}
        onChange={e => onUpdate('lastName', e.target.value)}
      />
      <Input
        id="email"
        label="Email"
        type="email"
        placeholder="Email"
        value={formData.email}
        error={errors.email}
        onChange={e => onUpdate('email', e.target.value)}
      />
    </div>
  </StepContainer>
)
