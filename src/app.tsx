import background from '@/assets/background.svg'
import createAccountIllustration from '@/assets/create-account-illustration.svg'
import { ProgressBar } from '@/components/ui/progress-bar'

const App = () => {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen relative"
      style={{ background: 'rgba(246, 247, 249, 1)' }}
    >
      <img
        src={background}
        alt="Background"
        className="absolute inset-0 z-0 w-full h-full object-cover"
      />

      <main className="w-full max-w-360 grid lg:grid-cols-2 h-full flex-1 p-12 gap-1 relative">
        <div className="flex flex-col gap-4 justify-between py-6">
          <div className="flex flex-col gap-4">
            <p className="text-2xl font-light">Let&apos;s get started</p>
            <p className="text-5xl font-bold">Create your account</p>
            <p className="text-base">Follow the steps to create your account</p>
          </div>
          <img
            src={createAccountIllustration}
            alt="Create Account Illustration"
            className="w-full h-auto"
          />
        </div>

        <div className="flex flex-col gap-1 items-center">
          <ProgressBar value={50} className="mx-auto w-[90%]" />
          <div
            className="rounded-2xl bg-white size-full"
            style={{ boxShadow: '-16px 4px 35px 0px rgba(0, 0, 0, 0.03)' }}
          >
            {/* Multi-Step Form Content */}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
