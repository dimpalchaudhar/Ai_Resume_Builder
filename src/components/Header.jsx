import { Link, NavLink } from 'react-router-dom'

const navClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-orange-600 text-white shadow-lg shadow-orange-200/30'
      : 'text-slate-700 hover:bg-slate-100'
  }`

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-semibold text-slate-900">
          Resume Builder
        </Link>

        <nav className="flex flex-wrap items-center gap-2">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
          <NavLink to="/auth/sign-in" className={navClass}>
            Sign in
          </NavLink>
          <NavLink to="/auth/sign-up" className={navClass}>
            Sign up
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
