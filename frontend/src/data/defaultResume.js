export const templateOptions = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'An editorial two-column layout with an airy header and polished contact rail.',
    type: 'Professional',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'A formal single-column layout with generous whitespace and leadership hierarchy.',
    type: 'Professional',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'A lean ATS-first document with plain structure, crisp alignment, and minimal decoration.',
    type: 'ATS',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'A sidebar-led editorial layout with timeline detail and strong visual personality.',
    type: 'Creative',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'A corporate split layout with a dedicated sidebar for contact, education, and skills.',
    type: 'Professional',
  },
  {
    id: 'compact',
    name: 'Compact',
    description: 'A dense developer layout built for one-page resumes and technical depth.',
    type: 'ATS',
  },
  {
    id: 'ats-friendly',
    name: 'ATS Friendly',
    description: 'A streamlined variant of the minimal template optimized for ATS parsing.',
    type: 'ATS',
  },
  {
    id: 'designer',
    name: 'Designer',
    description: 'A presentation-friendly layout with a strong visual sidebar and creative rhythm.',
    type: 'Creative',
  },
  {
    id: 'developer',
    name: 'Developer',
    description: 'A technical sidebar-and-timeline layout tailored for engineers and product builders.',
    type: 'Professional',
  },
  {
    id: 'simple-clean',
    name: 'Simple Clean',
    description: 'An understated, elegant single-column format that keeps the focus on content.',
    type: 'ATS',
  },
  {
    id: 'ats-corporate',
    name: 'Corporate ATS',
    description: 'A clean corporate resume with clear section dividers, measured spacing, and PDF-safe alignment.',
    type: 'ATS',
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'A configurable layout with accent and structure controls for a bespoke finish.',
    type: 'Custom',
  },
]

export const createEmptyResume = () => ({
  _id: '',
  title: 'Untitled Resume',
  personalInfo: {
    name: 'Aarav Mehta',
  },
  template: 'modern',
  personal: {
    fullName: 'Aarav Mehta',
    role: 'Frontend Developer',
    email: 'aarav@example.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    website: 'https://portfolio.example.com',
    linkedin: 'https://linkedin.com/in/aarav',
    github: 'https://github.com/aarav',
  },
  summary:
    'Frontend developer focused on product detail, scalable React architecture, and polished user experiences across web products.',
  education: [
    {
      school: 'National Institute of Technology',
      degree: 'B.Tech in Computer Science',
      startDate: '2019',
      endDate: '2023',
      details: 'Focused on software engineering, data structures, and interface development.',
      marks: '8.5',
      marksType: 'CGPA',
    },
  ],
  experience: [
    {
      company: 'PixelForge Studio',
      role: 'React Developer Intern',
      startDate: '2023',
      endDate: '2024',
      highlights:
        'Built reusable UI components for onboarding and analytics flows; improved page load performance; partnered with designers to launch responsive client dashboards.',
    },
  ],
  skills: {
    languages: 'JavaScript, TypeScript, HTML, CSS',
    frameworks: 'React, Vite, Express',
    tools: 'Git, Figma, MongoDB, Tailwind CSS',
    soft: 'Communication, teamwork, ownership',
  },
  templateSettings: {
    accentColor: '#2563eb',
    layout: 'split',
  },
  projects: [
    {
      name: 'AI Resume Builder',
      techStack: 'React, Node.js, MongoDB, Ollama',
      link: 'https://github.com/example/ai-resume-builder',
      description:
        'Developed a full-stack resume platform with editable templates, local AI enhancement, and reliable PDF export.',
    },
  ],
  certifications: [],
  createdAt: '',
  updatedAt: '',
})

function normalizeEducationItem(item = {}) {
  return {
    school: item.school ?? '',
    degree: item.degree ?? '',
    startDate: item.startDate ?? '',
    endDate: item.endDate ?? '',
    details: item.details ?? item.description ?? '',
    marks: item.marks ?? '',
    marksType: item.marksType ?? 'CGPA',
  }
}

function normalizeCertificationItem(item = {}) {
  const source = typeof item === 'string' ? { name: item } : item || {}

  return {
    name: source.name ?? source.title ?? source.certification ?? '',
    issuer: source.issuer ?? source.organization ?? source.provider ?? '',
    issueDate: source.issueDate ?? source.date ?? source.startDate ?? '',
    expiryDate: source.expiryDate ?? source.validUntil ?? source.endDate ?? '',
    credentialId: source.credentialId ?? source.credentialID ?? source.id ?? '',
    url: source.url ?? source.link ?? '',
    details: source.details ?? source.description ?? '',
  }
}

export const normalizeResumeData = (resume = {}) => {
  const fallback = createEmptyResume()
  const { resumeTitle, ...rawResume } = resume

  const resolvedFullName =
    resume.personal?.fullName?.trim() || resume.fullName?.trim() || resume.personalInfo?.name?.trim() || fallback.personal.fullName
  const resolvedRole = resume.personal?.role || resume.role || fallback.personal.role
  const resolvedEmail = resume.personal?.email || resume.email || fallback.personal.email
  const resolvedPhone = resume.personal?.phone || resume.phone || fallback.personal.phone

  return {
    ...fallback,
    ...rawResume,
    personalInfo: {
      ...fallback.personalInfo,
      ...(resume.personalInfo || {}),
      name: resolvedFullName,
    },
    personal: {
      ...fallback.personal,
      ...(resume.personal || {}),
      fullName: resolvedFullName,
      role: resolvedRole,
      email: resolvedEmail,
      phone: resolvedPhone,
    },
    skills: {
      ...fallback.skills,
      ...(resume.skills || {}),
    },
    templateSettings: {
      ...fallback.templateSettings,
      ...(resume.templateSettings || {}),
    },
    education: Array.isArray(resume.education)
      ? resume.education.map((item) => normalizeEducationItem(item))
      : fallback.education,
    experience: Array.isArray(resume.experience) ? resume.experience : fallback.experience,
    projects: Array.isArray(resume.projects) ? resume.projects : fallback.projects,
    certifications: Array.isArray(resume.certifications)
      ? resume.certifications.map((item) => normalizeCertificationItem(item))
      : fallback.certifications,
  }
}

export const arrayItemFactory = {
  education: () => ({
    school: '',
    degree: '',
    startDate: '',
    endDate: '',
    details: '',
    marks: '',
    marksType: 'CGPA',
  }),
  experience: () => ({
    company: '',
    role: '',
    startDate: '',
    endDate: '',
    highlights: '',
  }),
  projects: () => ({
    name: '',
    techStack: '',
    link: '',
    description: '',
  }),
  certifications: () => ({
    name: '',
    issuer: '',
    issueDate: '',
    expiryDate: '',
    credentialId: '',
    url: '',
  }),
}

export const stepConfig = [
  { id: 'personal', label: 'Personal Info' },
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
]

export function resolveTemplateLayout(templateId) {
  const layoutMap = {
    modern: 'modern',
    executive: 'executive',
    minimal: 'minimal',
    creative: 'creative',
    professional: 'professional',
    compact: 'compact',
    'ats-friendly': 'minimal',
    designer: 'creative',
    developer: 'compact',
    'simple-clean': 'minimal',
    'ats-corporate': 'ats',
    custom: 'custom',
  }

  return layoutMap[templateId] ?? 'modern'
}
