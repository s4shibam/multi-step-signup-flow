import { Button } from '@/components/ui/button'

type TStepContainerProps = {
  title: React.ReactNode
  children: React.ReactNode
  onBack: () => void
  onContinue: () => void
  continueLabel?: string
  isLoading?: boolean
}

export const StepContainer = ({
  title,
  children,
  onBack,
  onContinue,
  continueLabel = 'Continue',
  isLoading = false,
}: TStepContainerProps) => (
  <div className="flex h-full flex-col">
    <div className="flex flex-1 flex-col gap-10">
      {title && <p className="text-2xl text-text-5">{title}</p>}
      {children}
    </div>

    <div className="mt-10 flex gap-3">
      <Button variant="outline" className="flex-1" onClick={onBack}>
        Back
      </Button>
      <Button
        variant="primary"
        className="flex-1"
        onClick={onContinue}
        loading={isLoading}
      >
        {continueLabel}
      </Button>
    </div>
  </div>
)
