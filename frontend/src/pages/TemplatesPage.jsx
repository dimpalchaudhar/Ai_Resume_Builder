import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BadgeCheck,
  BriefcaseBusiness,
  Columns3,
  LayoutGrid,
  Sparkles,
  WandSparkles,
} from 'lucide-react'
import StepIndicator from '@/components/templates/StepIndicator'
import TemplateGrid from '@/components/templates/TemplateGrid'
import TemplateSelectionHeader from '@/components/templates/TemplateSelectionHeader'
import TemplateTabs from '@/components/templates/TemplateTabs'
import { useResume } from '@/context/ResumeContext'

const steps = [
  {
    title: 'Choose Template',
    description: 'Pick a layout that fits your role, experience level, and personal style.',
  },
  {
    title: 'Enter Details',
    description: 'Add your experience, education, and skills in a clean step-by-step flow.',
  },
  {
    title: 'Download Resume',
    description: 'Export a polished PDF that is ready to send to employers.',
  },
]

const tabs = [
  { id: 'all', label: 'All Templates', icon: LayoutGrid },
  { id: 'simple', label: 'Simple', icon: Sparkles },
  { id: 'modern', label: 'Modern', icon: WandSparkles },
  { id: 'one-column', label: 'One Column', icon: Columns3 },
  { id: 'professional', label: 'Professional', icon: BriefcaseBusiness },
  { id: 'ats', label: 'ATS', icon: BadgeCheck },
]

const tabMatchers = {
  all: () => true,
  simple: (template) =>
    ['minimal', 'compact', 'simple-clean', 'ats-friendly'].includes(template.id),
  modern: (template) => ['modern', 'creative', 'custom', 'designer'].includes(template.id),
  'one-column': (template) =>
    [
      'professional',
      'executive',
      'minimal',
      'compact',
      'ats-friendly',
      'simple-clean',
      'ats-corporate',
      'developer',
    ].includes(template.id),
  professional: (template) => ['professional', 'executive', 'developer', 'modern'].includes(template.id),
  ats: (template) =>
    ['minimal', 'compact', 'ats-friendly', 'simple-clean', 'ats-corporate', 'developer'].includes(template.id),
}

function TemplatesPage() {
  const navigate = useNavigate()
  const { currentResume, setCurrentResume, templateOptions, loading } = useResume()
  const [activeTab, setActiveTab] = useState('all')
  const [isHydrating, setIsHydrating] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsHydrating(false)
    }, 220)

    return () => window.clearTimeout(timer)
  }, [])

  const filteredTemplates = useMemo(() => {
    const matcher = tabMatchers[activeTab] || tabMatchers.all
    return templateOptions.filter((template) => matcher(template))
  }, [activeTab, templateOptions])

  const templateCounts = useMemo(
    () =>
      tabs.map((tab) => ({
        ...tab,
        count: templateOptions.filter((template) => (tabMatchers[tab.id] || tabMatchers.all)(template))
          .length,
      })),
    [templateOptions],
  )

  function handleUseTemplate(templateId) {
    setCurrentResume((previous) => ({ ...previous, template: templateId }))
    navigate('/builder')
  }

  function handlePreviewTemplate(templateId) {
    setCurrentResume((previous) => ({ ...previous, template: templateId }))
    navigate('/preview')
  }

  return (
    <div className="space-y-8">
      <TemplateSelectionHeader />

      <section className="rounded-[36px] border border-slate-200 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_35%),linear-gradient(180deg,#ffffff,#f8fafc)] px-5 py-6 shadow-[0_22px_60px_rgba(15,23,42,0.06)] md:px-8 md:py-8">
        <StepIndicator steps={steps} activeStep={0} />

        <div className="mx-auto max-w-3xl py-10 text-center md:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-blue-600">
            Template Gallery
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            Resume Templates
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            Explore clean, professional designs shown as real mini resume pages, and pick the
            layout that matches your story.
          </p>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <TemplateTabs tabs={templateCounts} activeTab={activeTab} onChange={setActiveTab} />
        </div>
      </section>

      <TemplateGrid
        templates={filteredTemplates}
        selectedTemplateId={currentResume.template}
        loading={loading || isHydrating}
        onPreviewTemplate={handlePreviewTemplate}
        onUseTemplate={handleUseTemplate}
        onResetFilters={() => setActiveTab('all')}
      />
    </div>
  )
}

export default TemplatesPage
