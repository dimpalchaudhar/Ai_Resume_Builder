import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getUser, signOut } from '@/lib/auth'

function AppShell({ children, themeControl }) {
  const [user, setUser] = useState(getUser())
  const navigate = useNavigate()
  const navLinkClassName = ({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`

  useEffect(() => {
    const handleAuthChange = () => setUser(getUser())
    window.addEventListener('auth-changed', handleAuthChange)
    return () => window.removeEventListener('auth-changed', handleAuthChange)
  }, [])

  function handleSignOut() {
    signOut()
    setUser(null)
    navigate('/auth/sign-in')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--page-bg)] text-[var(--text-primary)] transition-colors duration-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.78),transparent_58%)]" />
      <div className="pointer-events-none absolute left-[-5rem] top-24 h-64 w-64 rounded-full bg-[var(--brand-soft)] blur-3xl" />
      <div className="pointer-events-none absolute right-[-6rem] top-40 h-72 w-72 rounded-full bg-[rgba(96,165,250,0.14)] blur-3xl" />

      <header className="sticky top-0 z-30 border-b border-[var(--border-color)] bg-[color:var(--surface-strong)]/86 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand),var(--brand-strong))] text-lg font-bold text-white shadow-[0_16px_32px_rgba(230,126,34,0.25)]">
              AI
            </div>
            <div>
              <p className="font-display text-lg tracking-tight">AI Resume Builder</p>
              <p className="text-sm text-[var(--text-muted)]">Premium AI resumes with local enhancement</p>
            </div>
          </Link>

          <nav className="flex w-full flex-wrap items-center gap-2 overflow-x-auto rounded-full border border-[var(--border-color)] bg-[var(--surface)] p-1 shadow-[var(--card-shadow)] md:w-auto">
            <NavLink to="/" className={navLinkClassName}>
              Home
            </NavLink>
            <NavLink to="/builder" className={navLinkClassName}>
              Builder
            </NavLink>
            <NavLink to="/templates" className={navLinkClassName}>
              Templates
            </NavLink>
            <NavLink to="/preview" className={navLinkClassName}>
              Preview
            </NavLink>
            <div className="ml-auto flex flex-wrap items-center gap-2">
              {!user ? (
                <>
                  <NavLink to="/auth/sign-in" className={navLinkClassName}>
                    Sign in
                  </NavLink>
                  <NavLink
                    to="/auth/sign-up"
                    className={({ isActive }) =>
                      `nav-pill ${isActive ? 'active' : ''} bg-[linear-gradient(135deg,#f97316,#ea580c)] text-white hover:bg-[linear-gradient(135deg,#fb923c,#f97316)]`
                    }
                  >
                    Sign up
                  </NavLink>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="nav-pill bg-[linear-gradient(135deg,#f97316,#ea580c)] text-white hover:bg-[linear-gradient(135deg,#fb923c,#f97316)]"
                >
                  Sign out
                </button>
              )}
            </div>
          </nav>
          <div className="mt-3 w-full md:mt-0 md:w-auto">
            {themeControl}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}

export default AppShell
