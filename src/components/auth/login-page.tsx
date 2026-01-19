import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import * as z from 'zod'
import { Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import AuthLayout from '../layouts/auth-layout'
import { Link } from '@tanstack/react-router'

const LoginScreen = () => {
  const [showPassword, setShowPassword] = React.useState(false)

  const formSchema = z.object({
    email: z.string().email('Please enter a valid email address.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
  })

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (data: any) => {
    console.log('Login Form Data:', data)
  }

  return (
    <AuthLayout title="Login to your Account!">
      <div className="space-y-6 pt-4">
        <FieldGroup>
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
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Password</FieldLabel>
                <div className="relative">
                  <Input
                    {...field}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    className="h-11 pr-12"
                    aria-invalid={fieldState.invalid}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>

        <Button onClick={handleSubmit(onSubmit)} size={'lg'} className="w-full">
          Login
        </Button>
      </div>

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
    </AuthLayout>
  )
}

export default LoginScreen
