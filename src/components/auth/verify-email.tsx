import * as React from 'react'
import { Button } from '@/components/ui/button'

const VerifyEmail = () => {
  const [countdown, setCountdown] = React.useState(5)

  React.useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [countdown])

  const handleOpenEmail = () => {
    console.log('Opening email app...')
    window.open('mailto:', '_blank')
  }

  const handleResend = () => {
    console.log('Resending verification email...')
    setCountdown(5)
  }

  return (
    <div className="">
      <div className="w-full max-w-sm">
        <div className="space-y-6">
          <p className="text-gray-600">
            Please check your email and click on Login.
          </p>

          <Button size={'lg'} className="w-full" onClick={handleOpenEmail}>
            Open email app
          </Button>

          <p className="text-gray-700">
            Didn't receive link?{' '}
            <button
              onClick={handleResend}
              disabled={countdown > 0}
              className={`font-medium ${
                countdown > 0
                  ? 'text-blue-400 cursor-not-allowed'
                  : 'text-blue-600 hover:underline'
              }`}
            >
              Resend in 0:0{countdown}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default VerifyEmail
