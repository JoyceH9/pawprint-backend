import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import SoftInput from '../components/ui/SoftInput'

const schema = z
  .object({
    email: z.string().email('Invalid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: 'Passwords do not match',
    path: ['confirm'],
  })

type FormData = z.infer<typeof schema>

export default function Register() {
  const { register: authRegister } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    try {
      setServerError('')
      await authRegister(data.email, data.password)
      navigate('/profile')
    } catch {
      setServerError('Registration failed. Email may already be in use.')
    }
  }

  return (
    <div className="min-h-dvh bg-background flex flex-col items-center justify-center px-6 py-12">
      {/* Logo */}
      <div className="mb-8 flex flex-col items-center gap-3">
        <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg shadow-amber-200">
          <span className="material-symbols-outlined text-white" style={{ fontSize: 40 }}>
            pets
          </span>
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-on-surface font-headline">PawPrint</h1>
          <p className="text-on-surface-variant font-body mt-1">Start your pet's journey</p>
        </div>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-surface-container-lowest rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-on-surface font-headline mb-6">Create account</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <SoftInput
            label="Email"
            type="email"
            placeholder="you@example.com"
            icon="mail"
            error={errors.email?.message}
            {...register('email')}
          />
          <SoftInput
            label="Password"
            type="password"
            placeholder="••••••••"
            icon="lock"
            error={errors.password?.message}
            {...register('password')}
          />
          <SoftInput
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            icon="lock_reset"
            error={errors.confirm?.message}
            {...register('confirm')}
          />

          {serverError && (
            <p className="text-sm text-error font-label text-center">{serverError}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full rounded-full bg-gradient-to-br from-amber-400 to-amber-500 py-3.5 text-white font-semibold font-label shadow-md shadow-amber-100 active:scale-[0.98] transition-transform disabled:opacity-60"
          >
            {isSubmitting ? 'Creating…' : 'Create Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-on-surface-variant font-body">
          Already have an account?{' '}
          <Link to="/login" className="text-primary font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
