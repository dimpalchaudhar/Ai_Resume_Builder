import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { aiApi, resumeApi } from '@/lib/api'
import { getUser } from '@/lib/auth'
import {
  arrayItemFactory,
  createEmptyResume,
  normalizeResumeData,
  stepConfig,
  templateOptions,
} from '@/data/defaultResume'
import { validateResume } from '@/lib/validation'
import useTheme from '@/hooks/useTheme'

const ResumeContext = createContext(null)
const ANONYMOUS_USER_ID_KEY = 'anonymous-user-id'

function getOrCreateAnonymousId() {
  try {
    const stored = localStorage.getItem(ANONYMOUS_USER_ID_KEY)
    if (stored) {
      return stored
    }

    const nextId = crypto.randomUUID()
    localStorage.setItem(ANONYMOUS_USER_ID_KEY, nextId)
    return nextId
  } catch {
    return null
  }
}

function updateNestedValue(target, path, value) {
  const keys = path.split('.')
  const next = structuredClone(target)
  let cursor = next

  for (let index = 0; index < keys.length - 1; index += 1) {
    const key = keys[index]
    if (cursor[key] == null || typeof cursor[key] !== 'object') {
      cursor[key] = {}
    }
    cursor = cursor[key]
  }

  cursor[keys[keys.length - 1]] = value
  return next
}

function resolveStoredResume(resume = {}) {
  return resume.data ?? resume
}

export function ResumeProvider({ children }) {
  const [resumes, setResumes] = useState([])
  const [currentResume, setCurrentResume] = useState(createEmptyResume)
  const [currentStep, setCurrentStep] = useState(stepConfig[0].id)
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [anonymousId] = useState(() => getOrCreateAnonymousId())
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [enhancing, setEnhancing] = useState(false)
  const [error, setError] = useState('')
  const [validationErrors, setValidationErrors] = useState({})

  async function fetchSavedResumes() {
    const authUser = getUser()
    const ownerId = authUser?.id || anonymousId

    if (!ownerId) {
      setLoading(false)
      return
    }

    try {
      const data = await resumeApi.getByUserId(ownerId)
      const savedResumes = Array.isArray(data.resumes)
        ? data.resumes
        : data.resumeData
        ? [data.resumeData]
        : Array.isArray(data)
        ? data
        : [data]

      const normalizedResumes = savedResumes
        .filter(Boolean)
        .map((resume) => {
          const normalizedResume = normalizeResumeData(resolveStoredResume(resume))
          if (resume._id) normalizedResume._id = resume._id
          if (resume.userId) normalizedResume.userId = resume.userId
          return normalizedResume
        })

      startTransition(() => {
        setResumes(normalizedResumes)
        setCurrentResume(
          normalizedResumes[0] ?? normalizeResumeData(createEmptyResume()),
        )
      })
    } catch (loadError) {
      if (
        loadError.message.includes('Resume not found') ||
        loadError.message.includes('404')
      ) {
        startTransition(() => {
          setCurrentResume(createEmptyResume())
          setResumes([])
        })
      } else {
        setError(loadError.message)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSavedResumes()
  }, [anonymousId])

  function updateField(path, value) {
    console.log('updateField', path, value)
    setCurrentResume((previous) => {
      const next = updateNestedValue(previous, path, value)

      if (path === 'personal.fullName') {
        next.personalInfo = {
          ...next.personalInfo,
          name: value,
        }
      }

      return next
    })
  }

  function updateArrayItem(section, index, field, value) {
    console.log('updateArrayItem', section, index, field, value)
    setCurrentResume((previous) => {
      const next = structuredClone(previous)
      next[section][index][field] = value
      return next
    })
  }

  function addArrayItem(section) {
    setCurrentResume((previous) => ({
      ...previous,
      [section]: [...previous[section], arrayItemFactory[section]()],
    }))
  }

  function removeArrayItem(section, index) {
    setCurrentResume((previous) => ({
      ...previous,
      [section]: previous[section].filter((_, itemIndex) => itemIndex !== index),
    }))
  }

  function createResume() {
    setCurrentResume(normalizeResumeData(createEmptyResume()))
    setCurrentStep(stepConfig[0].id)
    setValidationErrors({})
    setError('')
  }

  function selectResume(id) {
    if (currentResume._id === id) {
      setError('')
      return
    }

    const selectedResume = resumes.find((resume) => resume._id === id)
    if (!selectedResume) {
      setError('Resume not found')
      return
    }

    setCurrentResume(selectedResume)
    setError('')
  }

  async function saveResume() {
    const errors = validateResume(currentResume)
    setValidationErrors(errors)

    if (Object.keys(errors).length > 0) {
      setError('Please fix the highlighted fields before saving.')
      return false
    }

    const authUser = getUser()
    const ownerId = authUser?.id || anonymousId

    if (!ownerId) {
      setError('Unable to save resume. Guest or authenticated user ID not available.')
      return false
    }

    setSaving(true)
    setError('')

    try {
      const savePayload = {
        ...currentResume,
        fullName: currentResume.personal?.fullName || currentResume.fullName,
        email: currentResume.personal?.email || currentResume.email,
        phone: currentResume.personal?.phone || currentResume.phone,
        role: currentResume.personal?.role || currentResume.role,
      }

      console.log('Saving resume payload:', savePayload)

      const response = await resumeApi.save(ownerId, savePayload)
      console.log('Save response:', response)

      const getNormalizedResume = (resume) => {
        const source = resolveStoredResume(resume)
        const normalized = normalizeResumeData(source)
        normalized._id = resume._id ?? normalized._id
        normalized.userId = resume.userId ?? normalized.userId
        return normalized
      }

      const normalizedPayload = getNormalizedResume(
        response.resumeData ?? response.resume ?? response,
      )

      setCurrentResume(normalizedPayload)

      setResumes((previous) => {
        if (Array.isArray(response.resumes) && response.resumes.length > 0) {
          return response.resumes.map((resume) => getNormalizedResume(resume))
        }

        const existingIndex = previous.findIndex(
          (item) => item._id === normalizedPayload._id,
        )
        if (existingIndex >= 0) {
          return previous.map((item) =>
            item._id === normalizedPayload._id ? normalizedPayload : item,
          )
        }

        return [normalizedPayload, ...previous]
      })

      return true
    } catch (saveError) {
      console.error('Resume save failed:', saveError)
      setError(saveError.message)
      return false
    } finally {
      setSaving(false)
    }
  }

  function getResumeId(resume) {
    return (
      resume?._id || resume?.id || resume?.data?._id || resume?.data?.id || ''
    )
  }

  async function deleteResume(id) {
    const resumeId = id || getResumeId(currentResume)
    if (!resumeId) {
      setError('Unable to delete resume: invalid resume id.')
      return
    }

    try {
      await resumeApi.delete(resumeId)
      setResumes((previous) =>
        previous.filter((resume) => getResumeId(resume) !== resumeId),
      )

      if (getResumeId(currentResume) === resumeId) {
        setCurrentResume(normalizeResumeData(createEmptyResume()))
      }

      if (anonymousId) {
        await fetchSavedResumes()
      }
    } catch (deleteError) {
      console.error('Delete resume failed:', deleteError)
      setError(deleteError.message)
    }
  }

  async function enhanceContent({ content, section, onComplete }) {
    const sourceText = String(content ?? '').trim()

    if (!sourceText) {
      setError('Add some text first, then ask AI to enhance it.')
      return
    }

    setEnhancing(true)
    setError('')

    try {
      const response = await aiApi.enhance(sourceText, section)
      const enhancedContent = response.enhancedContent ?? response.result ?? ''

      if (!enhancedContent.trim()) {
        throw new Error('AI enhancement returned no content.')
      }

      if (typeof onComplete === 'function') {
        onComplete(enhancedContent)
      }
    } catch (enhanceError) {
      setError(enhanceError.message)
    } finally {
      setEnhancing(false)
    }
  }

  const value = useMemo(
    () => ({
      resumes,
      currentResume,
      currentStep,
      theme,
      loading,
      saving,
      enhancing,
      error,
      validationErrors,
      templateOptions,
      stepConfig,
      setCurrentStep,
      setTheme,
      updateField,
      updateArrayItem,
      addArrayItem,
      removeArrayItem,
      createResume,
      selectResume,
      saveResume,
      deleteResume,
      enhanceContent,
      setCurrentResume,
    }),
    [
      resumes,
      currentResume,
      currentStep,
      theme,
      loading,
      saving,
      enhancing,
      error,
      validationErrors,
      createResume,
      selectResume,
      saveResume,
      deleteResume,
      enhanceContent,
      setCurrentResume,
    ],
  )

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
}

export function useResume() {
  const context = useContext(ResumeContext)

  if (!context) {
    throw new Error('useResume must be used inside ResumeProvider.')
  }

  return context
}
