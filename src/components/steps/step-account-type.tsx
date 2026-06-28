import { Briefcase, User } from 'lucide-react'

import { OptionCard } from '@/components/ui/option-card'
import type { TStepProps } from '@/types/form'

import { StepContainer } from './step-container'

export const StepAccountType = ({
  formData,
  errors,
  onUpdate,
  onBack,
  onContinue,
}: TStepProps) => (
  <StepContainer
    title={
      <>
        To join us tell us{' '}
        <span className="font-semibold">what type of account</span>
        <br />
        you are opening
      </>
    }
    onBack={onBack}
    onContinue={onContinue}
  >
    <div className="flex flex-col gap-5">
      <OptionCard
        label="Personal"
        value="personal"
        icon={User}
        selected={formData.accountType === 'personal'}
        onSelect={v => onUpdate('accountType', v)}
      />
      <OptionCard
        label="Business"
        value="business"
        icon={Briefcase}
        selected={formData.accountType === 'business'}
        onSelect={v => onUpdate('accountType', v)}
      />
      {errors.accountType && (
        <p className="text-xs text-danger">{errors.accountType}</p>
      )}
    </div>
  </StepContainer>
)
