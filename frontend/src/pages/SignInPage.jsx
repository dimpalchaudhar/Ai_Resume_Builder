import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '@/lib/api'
import { getUser, signIn, signOut } from '@/lib/auth'

function SignInPage() {
  const navigate = useNavigate()
  const user = getUser()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSignOut() {
    signOut()
    navigate('/auth/sign-in')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      console.log('Calling login API:', '/api/auth/login')
      const response = await authApi.login({ email, password })
      signIn(response.token, response.user)
      navigate('/')
    } catch (err) {
      console.error('Login error:', err)
      const message =
        err?.message?.includes('fetch') ||
        err?.message?.includes('NetworkError') ||
        err?.message?.includes('server unreachable') ||
        err?.message?.includes('CORS blocked')
          ? 'Backend not running or wrong URL'
          : 'Something went wrong'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl rounded-[32px] border border-[var(--border-color)] bg-[var(--surface)] p-8 shadow-[var(--card-shadow-strong)]">
      <div className="mb-8 space-y-3">
        <p className="text-sm uppercase tracking-[0.22em] text-[var(--text-muted)]">Account access</p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">Sign in to Resume Studio</h1>
        <p className="text-sm leading-6 text-[var(--text-muted)]">
          Use your email and password to continue building smart resumes.
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          Sign in to sync your resume across devices. Guest mode is available without an account.
        </p>
      </div>

      {user ? (
        <div className="rounded-[32px] border border-[var(--border-color)] bg-[var(--surface-alt)] p-8 text-sm text-[var(--text-primary)]">
          <p className="mb-4 text-base font-semibold">You are already signed in.</p>
          <p className="mb-4 text-[var(--text-muted)]">
            Sign out if you want to sign in with a different account.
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
        <form className="space-y-6" onSubmit={handleSubmit}>
          <label className="block">
          <span className="text-sm font-medium text-[var(--text-primary)]">Email</span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            required
            className="mt-2 w-full rounded-3xl border border-[var(--border-color)] bg-[var(--surface-alt)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-soft)]"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-[var(--text-primary)]">Password</span>
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            required
            className="mt-2 w-full rounded-3xl border border-[var(--border-color)] bg-[var(--surface-alt)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-soft)]"
          />
        </label>

        {error ? <p className="rounded-3xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center rounded-3xl bg-[linear-gradient(135deg,#f97316,#ea580c)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      )}

      <p className="mt-6 text-sm text-[var(--text-muted)]">
        Don&apos;t have an account?{' '}
        <Link to="/auth/sign-up" className="font-semibold text-[var(--brand)] hover:underline">
          Create one now
        </Link>
      </p>
    </div>
  )
}

export default SignInPage
