export function getAtsScore(resume = {}) {
  const summary = resume.summary?.trim() ?? ''
  const hasSummary = summary.length > 0

  const hasExperience = Array.isArray(resume.experience)
    ? resume.experience.some((item) => {
        return [item.role, item.company, item.highlights, item.description]
          .some((value) => Boolean(value?.toString().trim()))
      })
    : false

  const hasEducation = Array.isArray(resume.education)
    ? resume.education.some((item) => {
        return [item.school, item.degree, item.details, item.description]
          .some((value) => Boolean(value?.toString().trim()))
      })
    : false

  const hasSkills = resume.skills
    ? ['languages', 'frameworks', 'tools', 'soft'].some((key) => {
        const value = resume.skills[key]
        return Array.isArray(value)
          ? value.some((item) => Boolean(item?.toString().trim()))
          : Boolean(value?.toString().trim())
      })
    : false

  const keywordsText = [
    resume.personal?.role,
    summary,
    ...(Array.isArray(resume.experience)
      ? resume.experience.flatMap((item) => [item.role, item.company, item.highlights, item.description])
      : []),
    ...(resume.skills?.languages ? [resume.skills.languages] : []),
    ...(resume.skills?.frameworks ? [resume.skills.frameworks] : []),
    ...(resume.skills?.tools ? [resume.skills.tools] : []),
    ...(resume.skills?.soft ? [resume.skills.soft] : []),
  ]
    .filter(Boolean)
    .join(' ')
    .trim()

  const hasKeywords = keywordsText.length > 50

  let score = 0
  if (hasSummary) score += 20
  if (hasExperience) score += 20
  if (hasSkills) score += 20
  if (hasEducation) score += 20
  if (hasKeywords) score += 20

  return score
}

export function getAtsBadge(score) {
  if (score >= 80) {
    return {
      label: 'ATS Ready',
      classes: 'bg-green-100 text-green-600',
    }
  }

  if (score >= 50) {
    return {
      label: 'Needs Improvement',
      classes: 'bg-yellow-100 text-yellow-600',
    }
  }

  return {
    label: 'Low ATS Score',
    classes: 'bg-red-100 text-red-600',
  }
}
