import CompactTemplate from '@/components/template/CompactTemplate'
import AtsCorporateTemplate from '@/components/template/AtsCorporateTemplate'
import CreativeTemplate from '@/components/template/CreativeTemplate'
import CustomTemplate from '@/components/template/CustomTemplate'
import ExecutiveTemplate from '@/components/template/ExecutiveTemplate'
import MinimalTemplate from '@/components/template/MinimalTemplate'
import ModernTemplate from '@/components/template/ModernTemplate'
import ProfessionalTemplate from '@/components/template/ProfessionalTemplate'
import { resolveTemplateLayout } from '@/data/defaultResume'

function ResumeDocument({ resume, id = 'resume-preview', className = '' }) {
  const resolvedTemplate = resolveTemplateLayout(resume.template)
  const templateProps = { resume, id, className }

  switch (resolvedTemplate) {
    case 'ats':
      return <AtsCorporateTemplate {...templateProps} />
    case 'modern':
      return <ModernTemplate {...templateProps} />
    case 'executive':
      return <ExecutiveTemplate {...templateProps} />
    case 'minimal':
      return <MinimalTemplate {...templateProps} />
    case 'creative':
      return <CreativeTemplate {...templateProps} />
    case 'professional':
      return <ProfessionalTemplate {...templateProps} />
    case 'compact':
      return <CompactTemplate {...templateProps} />
    case 'custom':
      return <CustomTemplate {...templateProps} />
    default:
      return <ModernTemplate {...templateProps} />
  }
}

export default ResumeDocument
