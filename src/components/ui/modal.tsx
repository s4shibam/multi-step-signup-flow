import { cn } from '@/lib/utils'

type ModalProps = {
  isOpen: boolean
  children: React.ReactNode
  className?: string
  onClose?: () => void
}

export const Modal = ({
  isOpen,
  children,
  className = '',
  onClose,
}: ModalProps) => {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className={cn(
          'relative w-full rounded-2xl bg-white p-6 shadow-xl max-w-sm',
          className
        )}
        onClick={e => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}
