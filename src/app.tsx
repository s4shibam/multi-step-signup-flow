import { useState } from 'react'

import background from '@/assets/background.svg'
import createAccountIllustration from '@/assets/create-account-illustration.svg'
import { StepAccountType } from '@/components/steps/step-account-type'
import { StepName } from '@/components/steps/step-name'
import { StepOtpVerify } from '@/components/steps/step-otp-verify'
import { StepPassword } from '@/components/steps/step-password'
import { StepPhoneNumber } from '@/components/steps/step-phone-number'
import { SuccessModal } from '@/components/success-modal'
import { ProgressBar } from '@/components/ui/progress-bar'
import { useOpenClose } from '@/hooks/use-open-close'
import type { TFormData, TFormErrors, TStepProps } from '@/types/form'

const STEP_PROGRESS: Record<number, number> = {
  1: 0,
  2: 25,
  3: 50,
  4: 75,
  5: 100,
}

const INITIAL_FORM_DATA: TFormData = {
  accountType: '',
  countryCode: 'US',
  phone: '',
  otp: '',
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

const App = () => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<TFormData>(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState<TFormErrors>({})
  const [isLoading, setIsLoading] = useState(false)

  const {
    isOpen: isSuccessOpen,
    open: openSuccess,
    close: closeSuccess,
  } = useOpenClose()

  const updateField = (field: keyof TFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: undefined }))
  }

  const validateStep = (currentStep: number): boolean => {
    const next: TFormErrors = {}

    if (currentStep === 1) {
      if (!formData.accountType) {
        next.accountType = 'Please select an account type'
      }
    } else if (currentStep === 2) {
      if (!formData.phone) {
        next.phone = 'Mobile number is required'
      } else if (!/^\d{7,15}$/.test(formData.phone)) {
        next.phone = 'Enter a valid mobile number'
      }
    } else if (currentStep === 3) {
      if (formData.otp.length < 4) {
        next.otp = 'Please enter the complete 4-digit OTP'
      }
    } else if (currentStep === 4) {
      if (!formData.firstName.trim()) {
        next.firstName = 'First name is required'
      }
      if (!formData.lastName.trim()) {
        next.lastName = 'Last name is required'
      }
      if (!formData.email.trim()) {
        next.email = 'Email is required'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        next.email = 'Enter a valid email address'
      }
    } else if (currentStep === 5) {
      if (!formData.password) {
        next.password = 'Password is required'
      } else if (formData.password.length < 6) {
        next.password = 'Must be at least 6 characters'
      }
      if (!formData.confirmPassword) {
        next.confirmPassword = 'Please confirm your password'
      } else if (formData.password !== formData.confirmPassword) {
        next.confirmPassword = 'Both passwords must match'
      }
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleContinue = async () => {
    if (!validateStep(step)) return

    if (step === 5) {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1500))
      setIsLoading(false)
      openSuccess()
    } else {
      setStep(prev => prev + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setErrors({})
      setStep(prev => prev - 1)
    }
  }

  const stepProps: TStepProps = {
    formData,
    errors,
    isLoading,
    onUpdate: updateField,
    onBack: handleBack,
    onContinue: handleContinue,
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return <StepAccountType {...stepProps} />
      case 2:
        return <StepPhoneNumber {...stepProps} />
      case 3:
        return <StepOtpVerify {...stepProps} />
      case 4:
        return <StepName {...stepProps} />
      case 5:
        return <StepPassword {...stepProps} />
      default:
        return null
    }
  }

  const progress = STEP_PROGRESS[step]

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center"
      style={{ background: 'rgba(246, 247, 249, 1)' }}
    >
      <img
        src={background}
        alt=""
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      <main className="relative grid h-full w-full max-w-360 flex-1 gap-1 p-12 lg:grid-cols-2">
        <div className="lg:flex hidden flex-col justify-between gap-4 py-6">
          <div className="flex flex-col gap-4">
            <p className="text-2xl font-light text-text-5">
              Let&apos;s get started
            </p>
            <p className="text-5xl font-bold text-text-5">
              Create your account
            </p>
            <p className="text-base text-text-3">
              Follow the steps to create your account
            </p>
          </div>
          <img
            src={createAccountIllustration}
            alt="Create Account Illustration"
            className="h-auto w-full"
          />
        </div>

        <div className="flex flex-col items-center gap-1">
          {step > 1 && (
            <ProgressBar value={progress} className="mx-auto w-[90%]" />
          )}
          <div
            className="w-full flex-1 rounded-2xl bg-white p-10"
            style={{ boxShadow: '-16px 4px 35px 0px rgba(0, 0, 0, 0.03)' }}
          >
            {renderStep()}
          </div>
        </div>
      </main>

      <SuccessModal
        isOpen={isSuccessOpen}
        formData={formData}
        onGoToDashboard={() => {
          setStep(1)
          setFormData(INITIAL_FORM_DATA)
          setErrors({})
          closeSuccess()
        }}
      />
    </div>
  )
}

export default App
