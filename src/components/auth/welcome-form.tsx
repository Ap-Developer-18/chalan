import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Link, useNavigate } from '@tanstack/react-router'

const WelcomeForm = () => {
  const navigate = useNavigate()

  const formSchema = z.object({
    email: z.string().email('Please enter a valid email address.'),
  })

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
    },
  })

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log('Welcome Form Data:', data)
    navigate({ to: '/verify-email' })
  }

  return (
    <div className="space-y-4 mt-4">
      <Controller
        name="email"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Email</FieldLabel>
            <Input
              {...field}
              type="email"
              placeholder="info@gmail.com"
              className="h-11"
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button className="w-full" onClick={handleSubmit(onSubmit)} size={'lg'}>
        Continue
      </Button>

      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-secondary-foreground"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-secondary-foreground">OR</span>
        </div>
      </div>

      <div className="text-center">
        <p className="text-secondary-foreground font-medium text-sm mb-4">
          Log in quickly with WhatsApp
        </p>
        <div className="flex justify-center">
          <img
            src="/images/qr-code.png"
            alt="WhatsApp QR Code"
            className="size-24"
          />
        </div>
      </div>
      <div className="bg-[#D0D5DD] mt-6.5 h-px"></div>
      <p className="text-secondary-foreground text-sm mt-6">
        Don't have an account?{' '}
        <Link to="/" className="text-primary hover:underline font-medium">
          Contact us
        </Link>
      </p>
    </div>
  )
}

export default WelcomeForm
