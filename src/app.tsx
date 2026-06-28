import background from '@/assets/background.svg'
import createAccountIllustration from '@/assets/create-account-illustration.svg'

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative">
      <img
        src={background}
        alt="Background"
        className="absolute inset-0 -z-10 w-full h-full object-cover"
      />

      <p className="text-center text-blue-500 font-semibold text-2xl">
        Hello World
      </p>

      <img
        src={createAccountIllustration}
        alt="Create Account Illustration"
        className="w-1/3 h-1/3"
      />
    </div>
  )
}

export default App
