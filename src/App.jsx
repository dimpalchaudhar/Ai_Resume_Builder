import { Link, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import SignInPage from './auth/sign-in/index.jsx'
import SignUpPage from './auth/sign-up/index.jsx'

function HomePage() {
  return (
    <section className="grid items-center gap-10 rounded-[32px] bg-gradient-to-br from-orange-50 via-white to-sky-50 px-6 py-10 shadow-sm lg:grid-cols-2 lg:px-10 lg:py-14">
      <div className="max-w-xl">
        <p className="inline-flex rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-700">
          Smart AI resume builder
        </p>

        <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Your professional{' '}
          <span className="text-orange-600">AI resume</span>, ready in minutes
        </h1>

        <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg">
          Our AI resume builder saves your time with smart content suggestions and
          impactful summaries. Get hired faster.
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <Link
            to="/auth/sign-up"
            className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            Create AI Resume Now
          </Link>

          <Link
            to="/auth/sign-in"
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-orange-300 hover:text-orange-600"
          >
            Sign in to improve your resume
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white/80 p-4">
            <p className="text-2xl font-bold text-gray-900">48%</p>
            <p className="mt-1 text-sm text-gray-600">
              more likely to get hired
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white/80 p-4">
            <p className="text-2xl font-bold text-gray-900">12%</p>
            <p className="mt-1 text-sm text-gray-600">
              better pay with your next job
            </p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="mx-auto max-w-md rounded-[28px] border border-gray-200 bg-white p-5 shadow-xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Resume Preview</p>
              <h2 className="text-xl font-bold text-gray-900">Aarav Mehta</h2>
              <p className="text-sm text-orange-600">Frontend Developer</p>
            </div>
            <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              ATS Ready
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-gray-50 p-4">
              <div className="h-3 w-28 rounded-full bg-gray-300" />
              <div className="mt-3 space-y-2">
                <div className="h-2 rounded-full bg-gray-200" />
                <div className="h-2 rounded-full bg-gray-200" />
                <div className="h-2 w-4/5 rounded-full bg-gray-200" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-orange-50 p-4">
                <div className="h-3 w-20 rounded-full bg-orange-300" />
                <div className="mt-3 space-y-2">
                  <div className="h-2 rounded-full bg-orange-200" />
                  <div className="h-2 w-5/6 rounded-full bg-orange-200" />
                </div>
              </div>

              <div className="rounded-2xl bg-sky-50 p-4">
                <div className="h-3 w-20 rounded-full bg-sky-300" />
                <div className="mt-3 space-y-2">
                  <div className="h-2 rounded-full bg-sky-200" />
                  <div className="h-2 w-4/5 rounded-full bg-sky-200" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth/sign-in" element={<SignInPage />} />
          <Route path="/auth/sign-up" element={<SignUpPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
