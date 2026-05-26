export function validateResume(resume) {
  const errors = {}

  if (!resume.personal.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  }

  if (!resume.personal.email.trim()) {
    errors.email = 'Email is required.'
  }

  if (!resume.personal.role.trim()) {
    errors.role = 'Target role is required.'
  }

  if (!resume.summary.trim()) {
    errors.summary = 'Professional summary is required.'
  }

  if (!resume.experience.length) {
    errors.experience = 'Add at least one experience entry.'
  }

  if (!resume.education.length) {
    errors.education = 'Add at least one education entry.'
  }

  if (!resume.projects.length) {
    errors.projects = 'Add at least one project entry.'
  }

  return errors
}
