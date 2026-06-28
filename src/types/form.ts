export type TFormData = {
  accountType: 'personal' | 'business' | ''
  countryCode: string
  phone: string
  otp: string
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
}

export type TFormErrors = Partial<Record<keyof TFormData, string>>

export type TStepProps = {
  formData: TFormData
  errors: TFormErrors
  onUpdate: (field: keyof TFormData, value: string) => void
  onBack: () => void
  onContinue: () => void
  isLoading?: boolean
}
