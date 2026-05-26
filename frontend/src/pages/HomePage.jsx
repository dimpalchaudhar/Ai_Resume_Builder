import { Link, useNavigate } from 'react-router-dom'
import SectionCard from '@/components/layout/SectionCard'
import { useResume } from '@/context/ResumeContext'
import { getAtsBadge, getAtsScore } from '@/components/preview/ats'

function HomePage() {
  const { resumes, currentResume, createResume, selectResume, deleteResume, loading } = useResume()
  const navigate = useNavigate()

  function handleCreateResume() {
    createResume()
    navigate('/builder')
  }

  const previewName =
    currentResume.personal?.fullName || currentResume.fullName || 'Your name here'
  const previewRole = currentResume.personal?.role || currentResume.role || 'Resume role'
  const previewSummary =
    currentResume.summary ||
    'Add a summary in the builder to showcase your strengths and recruiter-ready language.'
  const previewExperience = currentResume.experience?.[0] ?? {}
  const previewSkills = [
    currentResume.skills?.languages,
    currentResume.skills?.frameworks,
    currentResume.skills?.tools,
    currentResume.skills?.soft,
  ]
    .filter(Boolean)
    .flatMap((item) => (Array.isArray(item) ? item : [item]))
    .slice(0, 4)
  const atsScore = getAtsScore(currentResume)
  const atsBadge = getAtsBadge(atsScore)

  return (
    <div className="space-y-6">
      <section className="relative grid items-center gap-12 overflow-hidden rounded-[36px] border border-[var(--border-color)] bg-[var(--surface-alt)] px-6 py-12 shadow-[var(--card-shadow-strong)] lg:grid-cols-[1.2fr_0.92fr] lg:px-10 lg:py-16">
        <div className="pointer-events-none absolute -left-12 top-10 h-44 w-44 rounded-full bg-[var(--brand-soft)] blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[var(--brand-surface)] blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <p className="inline-flex rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-4 py-1 text-sm font-semibold text-[var(--brand)] shadow-sm">
            Smart AI resume builder
          </p>

          <h1 className="mt-6 max-w-3xl font-display text-5xl font-bold leading-tight tracking-tight text-[var(--text-primary)] lg:text-6xl">
            Your professional <span className="text-[var(--brand)]">AI resume</span>, ready
            in minutes
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-[var(--text-muted-strong)] sm:text-lg">
            Our AI resume builder saves your time with smart content suggestions and
            impactful summaries. Get hired faster.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={handleCreateResume}
              className="inline-flex items-center justify-center rounded-xl bg-[linear-gradient(135deg,#f97316,#ea580c)] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(249,115,22,0.28)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]"
            >
              Create AI Resume Now
            </button>

            <Link
              to="/templates"
              className="inline-flex items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)]"
            >
              Explore Templates
            </Link>
          </div>

          <p className="mt-3 text-sm text-[var(--text-muted)]">Trusted by 10,000+ job seekers</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1">
              <p className="text-3xl font-bold text-[var(--brand)]">48%</p>
              <p className="mt-2 text-sm text-[var(--text-muted-strong)]">more likely to get hired</p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1">
              <p className="text-3xl font-bold text-[var(--brand-strong)]">12%</p>
              <p className="mt-2 text-sm text-[var(--text-muted-strong)]">better pay with your next job</p>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <div className="mx-auto max-w-md rounded-[28px] border border-[var(--border-color)] bg-[var(--surface-strong)] p-6 shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.01]">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-[var(--text-muted)]">Resume Preview</p>
                <h2 className="mt-1 text-2xl font-bold text-[var(--text-primary)]">{previewName}</h2>
                <p className="text-sm text-[var(--brand)]">{previewRole}</p>
              </div>
              <div className={`rounded-full px-3 py-1 text-xs font-semibold ${atsBadge.classes}`}>
                {atsBadge.label} • ATS Score: {atsScore}%
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl bg-[var(--surface)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  Summary
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted-strong)]">{previewSummary}</p>
              </div>

              <div className="rounded-2xl bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                      Experience
                    </p>
                    <h3 className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                      {previewExperience.role || 'Your role here'}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-xs text-[var(--text-muted)] shadow-sm">
                    {previewExperience.startDate || 'Start'} - {previewExperience.endDate || 'Present'}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--text-muted-strong)]">{previewExperience.company || 'Company name'}</p>
                <p className="mt-2 text-xs leading-5 text-[var(--text-muted)]">
                  {previewExperience.highlights || previewExperience.description || 'Add experience details to make this section stand out.'}
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--surface)] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  Skills
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {previewSkills.length
                    ? previewSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                        >
                          {skill}
                        </span>
                      ))
                    : (
                      <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]">
                        Add skills in the builder
                      </span>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionCard
        title="Saved Resume"
        description="Your resume is saved automatically with an anonymous ID so you can continue editing later."
      >
        {loading ? (
          <p className="text-sm text-[var(--text-muted)]">Loading saved resume...</p>
        ) : resumes.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {resumes.map((resume, index) => (
              <div
                key={resume._id || index}
                className="rounded-[26px] border border-[var(--border-color)] bg-[linear-gradient(180deg,var(--surface),var(--surface-alt))] p-5 shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--card-shadow-strong)]"
              >
                <p className="text-sm text-[var(--text-muted)]">
                  {resume.personal?.role || resume.role || 'Role'}
                </p>
                <h2 className="mt-1 font-display text-2xl tracking-tight">
                  {resume.personal?.fullName || resume.fullName || 'Unnamed Resume'}
                </h2>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--text-muted)]">
                  {resume.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    to="/builder"
                    onClick={() => selectResume(resume._id)}
                    className="secondary-button"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteResume(resume._id)}
                    className="secondary-button bg-red-500 text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--text-muted)]">
            No resumes are saved yet. Create your first one from the builder.
          </p>
        )}
      </SectionCard>
    </div>
  )
}

export default HomePage
