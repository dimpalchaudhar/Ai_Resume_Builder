import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, User, Phone, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { authApi } from '@/lib/api'
import { getUser, signOut } from '@/lib/auth'

function SignUpPage() {
  const navigate = useNavigate()
  const user = getUser()
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  function handleSignOut() {
    signOut()
    navigate('/auth/sign-up')
  }

  const passwordStrength = useMemo(() => {
    const password = form.password
    const score = [
      password.length >= 8,
      /[A-Z]/.test(password),
      /[a-z]/.test(password),
      /[0-9]/.test(password),
      /[^A-Za-z0-9]/.test(password),
    ].filter(Boolean).length

    if (!password) {
      return null
    }

    if (score <= 2) {
      return { label: 'Weak', color: 'bg-rose-400', text: 'text-rose-200', width: 'w-1/3' }
    }

    if (score === 3 || score === 4) {
      return { label: 'Medium', color: 'bg-amber-400', text: 'text-amber-100', width: 'w-2/3' }
    }

    return { label: 'Strong', color: 'bg-emerald-400', text: 'text-emerald-100', width: 'w-full' }
  }, [form.password])

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const nextErrors = {}

    if (!form.name.trim()) {
      nextErrors.name = 'Full name is required'
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address'
    }

    if (!form.mobile.trim()) {
      nextErrors.mobile = 'Mobile number is required'
    } else if (!/^\d{10}$/.test(form.mobile.trim())) {
      nextErrors.mobile = 'Mobile number must be 10 digits'
    }

    if (!form.password) {
      nextErrors.password = 'Password is required'
    } else if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters'
    }

    if (!form.confirmPassword) {
      nextErrors.confirmPassword = 'Confirm password is required'
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match'
    }

    return nextErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setServerError('')
    setSuccess('')

    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setLoading(true)
    try {
      console.log('Calling signup API:', '/api/auth/register')
      await authApi.signup({
        name: form.name.trim(),
        email: form.email.trim(),
        mobile: form.mobile.trim(),
        password: form.password,
      })
      setSuccess('Account created successfully. Redirecting to sign in...')
      setForm({
        name: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: '',
      })
      setTimeout(() => navigate('/auth/sign-in'), 800)
    } catch (err) {
      console.error('Signup error:', err)
      const message =
        err?.message?.includes('fetch') ||
        err?.message?.includes('NetworkError') ||
        err?.message?.includes('server unreachable') ||
        err?.message?.includes('CORS blocked')
          ? 'Backend not running or wrong URL'
          : 'Something went wrong'
      setServerError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <section className="flex flex-col justify-center rounded-4xl bg-linear-to-br from-sky-600 via-violet-600 to-fuchsia-500 p-10 text-white shadow-2xl shadow-slate-950/30 sm:p-12">
          <div className="max-w-xl space-y-8">
            <div className="space-y-4">
              <p className="uppercase tracking-[0.26em] text-sm text-slate-200/80">
                AI Resume Studio
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Create your AI resume in minutes
              </h1>
              <p className="text-base leading-7 text-slate-100/90 sm:text-lg">
                Join thousands of job seekers using AI to build professional resumes with confidence.
              </p>
            </div>

            <div className="space-y-3 rounded-3xl bg-white/10 p-6 ring-1 ring-white/10 backdrop-blur-xl">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-slate-100">
                  <span>✔</span>
                </div>
                <p className="text-sm text-slate-100">ATS optimized templates for every job</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-slate-100">
                  <span>✔</span>
                </div>
                <p className="text-sm text-slate-100">Instant AI suggestions to refine your story</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-slate-100">
                  <span>✔</span>
                </div>
                <p className="text-sm text-slate-100">Export polished resumes in PDF</p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center">
          <div className="w-full max-w-xl rounded-4xl border border-white/10 bg-white/10 p-8 shadow-xl shadow-slate-950/20 backdrop-blur-xl ring-1 ring-white/10 sm:p-10">
            <div className="mb-8 space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-300">
                Start building
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white">Sign up for Resume Studio</h2>
              <p className="text-sm leading-6 text-slate-300">
                Create your account to save resumes, access AI suggestions, and export polished documents.
              </p>
              <p className="text-sm leading-6 text-slate-300">
                Sign in to sync your resume across devices. You can still use guest mode without an account.
              </p>
            </div>

            {user ? (
              <div className="rounded-4xl border border-white/10 bg-white/10 p-8 text-slate-100">
                <p className="mb-4 text-lg font-semibold text-white">Already signed in</p>
                <p className="mb-6 text-sm text-slate-300">
                  You are already signed in. Sign out if you want to create a different account.
                </p>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center justify-center rounded-3xl bg-[linear-gradient(135deg,#f97316,#ea580c)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="space-y-5">
                <label className="block text-sm text-slate-200">
                  <span className="mb-2 block font-medium text-slate-100">Full name</span>
                  <div className={`flex items-center gap-3 overflow-hidden rounded-2xl border p-0 ${
                    errors.name ? 'border-rose-400 bg-rose-500/10' : 'border-white/20 bg-white/5'
                  }`}>
                    <div className="flex h-12 w-12 items-center justify-center text-slate-300">
                      <User size={18} />
                    </div>
                    <input
                      value={form.name}
                      onChange={(event) => handleChange('name', event.target.value)}
                      type="text"
                      placeholder="Jane Doe"
                      className="h-12 flex-1 bg-transparent px-3 text-sm text-white outline-none transition focus:ring-0"
                    />
                  </div>
                  {errors.name && <p className="mt-2 text-sm text-rose-300">{errors.name}</p>}
                </label>

                <label className="block text-sm text-slate-200">
                  <span className="mb-2 block font-medium text-slate-100">Email</span>
                  <div className={`flex items-center gap-3 overflow-hidden rounded-2xl border p-0 ${
                    errors.email ? 'border-rose-400 bg-rose-500/10' : 'border-white/20 bg-white/5'
                  }`}>
                    <div className="flex h-12 w-12 items-center justify-center text-slate-300">
                      <Mail size={18} />
                    </div>
                    <input
                      value={form.email}
                      onChange={(event) => handleChange('email', event.target.value)}
                      type="email"
                      placeholder="you@example.com"
                      className="h-12 flex-1 bg-transparent px-3 text-sm text-white outline-none transition focus:ring-0"
                    />
                  </div>
                  {errors.email && <p className="mt-2 text-sm text-rose-300">{errors.email}</p>}
                </label>

                <label className="block text-sm text-slate-200">
                  <span className="mb-2 block font-medium text-slate-100">Mobile number</span>
                  <div className={`flex items-center gap-3 overflow-hidden rounded-2xl border p-0 ${
                    errors.mobile ? 'border-rose-400 bg-rose-500/10' : 'border-white/20 bg-white/5'
                  }`}>
                    <div className="flex h-12 w-12 items-center justify-center text-slate-300">
                      <Phone size={18} />
                    </div>
                    <input
                      value={form.mobile}
                      onChange={(event) => handleChange('mobile', event.target.value.replace(/\D/g, '').slice(0, 10))}
                      type="tel"
                      inputMode="numeric"
                      placeholder="123 456 7890"
                      className="h-12 flex-1 bg-transparent px-3 text-sm text-white outline-none transition focus:ring-0"
                    />
                  </div>
                  {errors.mobile && <p className="mt-2 text-sm text-rose-300">{errors.mobile}</p>}
                </label>

                <label className="block text-sm text-slate-200">
                  <span className="mb-2 block font-medium text-slate-100">Password</span>
                  <div className={`flex items-center gap-3 overflow-hidden rounded-2xl border p-0 ${
                    errors.password ? 'border-rose-400 bg-rose-500/10' : 'border-white/20 bg-white/5'
                  }`}>
                    <div className="flex h-12 w-12 items-center justify-center text-slate-300">
                      <Lock size={18} />
                    </div>
                    <input
                      value={form.password}
                      onChange={(event) => handleChange('password', event.target.value)}
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      className="h-12 flex-1 bg-transparent px-3 text-sm text-white outline-none transition focus:ring-0"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="mr-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-slate-300 transition hover:bg-white/15 hover:text-white"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {passwordStrength && (
                    <div className="mt-3 space-y-2">
                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                        <div className={`${passwordStrength.width} ${passwordStrength.color} h-2.5 transition-all duration-300`} />
                      </div>
                      <p className={`text-xs font-medium ${passwordStrength.text}`}>
                        {passwordStrength.label} password
                      </p>
                    </div>
                  )}
                  {errors.password && <p className="mt-2 text-sm text-rose-300">{errors.password}</p>}
                </label>

                <label className="block text-sm text-slate-200">
                  <span className="mb-2 block font-medium text-slate-100">Confirm password</span>
                  <div className={`flex items-center gap-3 overflow-hidden rounded-2xl border p-0 ${
                    errors.confirmPassword ? 'border-rose-400 bg-rose-500/10' : 'border-white/20 bg-white/5'
                  }`}>
                    <div className="flex h-12 w-12 items-center justify-center text-slate-300">
                      <Lock size={18} />
                    </div>
                    <input
                      value={form.confirmPassword}
                      onChange={(event) => handleChange('confirmPassword', event.target.value)}
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm password"
                      className="h-12 flex-1 bg-transparent px-3 text-sm text-white outline-none transition focus:ring-0"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="mr-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-slate-300 transition hover:bg-white/15 hover:text-white"
                      aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="mt-2 text-sm text-rose-300">{errors.confirmPassword}</p>}
                </label>
              </div>

              {serverError ? (
                <div className="rounded-3xl bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                  {serverError}
                </div>
              ) : null}

              {success ? (
                <div className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
                  {success}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-orange-500 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition duration-300 hover:scale-[1.02] hover:shadow-pink-500/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading && (
                  <span className="inline-flex h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                )}
                {loading ? 'Creating account...' : 'Create account'}
              </button>

              <div className="relative py-4 text-center text-xs text-slate-400">
                <span className="absolute left-4 right-4 top-1/2 h-px bg-white/10" />
                <span className="relative bg-slate-950 px-3">Or continue with</span>
              </div>

              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
              >
                <ArrowRight size={18} /> Continue with Google
              </button>
            </form>
            )}

            <p className="mt-6 text-center text-sm text-slate-300">
              Already have an account?{' '}
              <Link to="/auth/sign-in" className="font-semibold text-white hover:text-orange-300">
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default SignUpPage
