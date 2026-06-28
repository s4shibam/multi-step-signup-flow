import { CircleCheck, ShieldCheck } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import type { TFormData } from '@/types/form'

type TSuccessModalProps = {
  isOpen: boolean
  formData: TFormData
  onGoToDashboard: () => void
}

type TSummaryRow = {
  label: string
  value: string
}

const maskEmail = (email: string): string => {
  if (!email) return ''
  const atIndex = email.indexOf('@')
  if (atIndex < 2) return email
  return `${email.slice(0, 2)}····${email.slice(atIndex)}`
}

export const SuccessModal = ({
  isOpen,
  formData,
  onGoToDashboard,
}: TSuccessModalProps) => {
  const rows: TSummaryRow[] = [
    {
      label: 'Account Type',
      value:
        formData.accountType.charAt(0).toUpperCase() +
        formData.accountType.slice(1),
    },
    {
      label: 'Email',
      value: maskEmail(formData.email),
    },
    {
      label: 'Name',
      value: `${formData.firstName} ${formData.lastName}`.trim(),
    },
    {
      label: 'Mobile Number',
      value: formData.phone,
    },
  ]

  return (
    <Modal isOpen={isOpen} className="max-w-[479px] p-8">
      <div className="flex flex-col items-center gap-5">
        <CircleCheck
          className="size-14 text-brand-blue-300"
          strokeWidth={1.5}
        />

        <div className="text-center">
          <h2 className="text-2xl font-semibold text-text-4">
            You&apos;re all set!
          </h2>
          <p className="mt-1 text-sm text-text-3">
            Here&apos;s a quick summary of your account details
          </p>
        </div>

        <div className="w-full rounded-2xl bg-neutral-100 p-5">
          <dl className="flex flex-col gap-3">
            {rows.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4"
              >
                <dt className="text-sm text-neutral-500">{label}</dt>
                <dd className="text-sm font-medium text-neutral-900">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-center gap-2 text-xs text-text-3">
          <ShieldCheck className="size-4 shrink-0 text-emerald-500" />
          <span>Your account is secured with bank-grade security</span>
        </div>

        <Button
          variant="primary"
          className="w-1/2 mt-4"
          onClick={onGoToDashboard}
        >
          Go To Dashboard
        </Button>
      </div>
    </Modal>
  )
}
