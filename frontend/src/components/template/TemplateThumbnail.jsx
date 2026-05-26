import ResumeDocument from '@/components/preview/ResumeDocument'
import { createEmptyResume } from '@/data/defaultResume'

const baseResume = createEmptyResume()

const thumbnailBaseResume = {
  ...baseResume,
  title: 'Template Preview',
  personal: {
    ...baseResume.personal,
    fullName: 'Aarav Mehta',
    role: 'Senior Frontend Engineer',
    email: 'aarav@example.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    website: 'aarav.dev',
    linkedin: 'linkedin.com/in/aarav',
    github: 'github.com/aarav',
  },
  summary:
    'Frontend engineer focused on product design systems, scalable React interfaces, and polished user experiences.',
  education: [
    {
      school: 'National Institute of Technology',
      degree: 'B.Tech in Computer Science',
      startDate: '2019',
      endDate: '2023',
      details: 'Software engineering, UI systems, and product architecture.',
      marks: '8.7',
      marksType: 'CGPA',
    },
  ],
  experience: [
    {
      company: 'Northstar Labs',
      role: 'Senior Frontend Engineer',
      startDate: '2023',
      endDate: 'Present',
      highlights:
        'Led a design system overhaul; improved conversion flows; shipped reusable React primitives across product teams.',
    },
    {
      company: 'Arc Studio',
      role: 'UI Engineer',
      startDate: '2020',
      endDate: '2023',
      highlights:
        'Built responsive interfaces for analytics, onboarding, and client portals; raised performance; improved clarity across complex workflows.',
    },
  ],
  skills: {
    languages: 'JavaScript, TypeScript, HTML, CSS',
    frameworks: 'React, Vite, Next.js',
    tools: 'Git, Figma, Tailwind CSS, Storybook',
    soft: 'Communication, ownership, collaboration',
  },
  projects: [
    {
      name: 'AI Resume Builder',
      techStack: 'React, Node.js, MongoDB',
      link: 'aarav.dev/resume',
      description:
        'Built a resume platform with live previews; shipped PDF export; designed modular template controls.',
    },
    {
      name: 'Design System Kit',
      techStack: 'React, Storybook, CSS Variables',
      link: 'aarav.dev/design-system',
      description:
        'Created a production-ready component system used across marketing, onboarding, and dashboard experiences.',
    },
  ],
  certifications: [
    {
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      issueDate: '2024',
      expiryDate: '2027',
      credentialId: 'AWS-CCP-2409',
      url: 'aws.amazon.com/verification',
    },
    {
      name: 'Professional Scrum Master I',
      issuer: 'Scrum.org',
      issueDate: '2023',
      credentialId: 'PSM-I-2314',
      url: 'scrum.org/certificates',
    },
  ],
  templateSettings: {
    ...baseResume.templateSettings,
    layout: 'split',
  },
}

function buildThumbnailResume(templateId) {
  return {
    ...thumbnailBaseResume,
    template: templateId,
    templateSettings: {
      ...thumbnailBaseResume.templateSettings,
      layout: templateId === 'custom' ? 'sidebar' : thumbnailBaseResume.templateSettings.layout,
    },
  }
}

function TemplateThumbnail({ id }) {
  const previewResume = buildThumbnailResume(id)

  return (
    <div className="template-thumb-preview-shell" aria-hidden="true">
      <div className="template-thumb-preview-stage">
        <ResumeDocument
          resume={previewResume}
          id={`template-thumb-${id}`}
          className="template-thumb-preview-document"
        />
      </div>
    </div>
  )
}

export default TemplateThumbnail
