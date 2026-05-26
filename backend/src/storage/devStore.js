import { mkdir, readFile, writeFile } from 'fs/promises'
import path from 'path'
import crypto from 'crypto'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.resolve(__dirname, '../../.data')
const DATA_FILE = path.join(DATA_DIR, 'dev-store.json')

const DEFAULT_STATE = {
  users: [],
  resumes: [],
}

let cachedState = null

async function ensureDataDir() {
  await mkdir(DATA_DIR, { recursive: true })
}

async function loadState() {
  if (cachedState) {
    return structuredClone(cachedState)
  }

  try {
    const raw = await readFile(DATA_FILE, 'utf8')
    cachedState = JSON.parse(raw)
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error
    }

    cachedState = structuredClone(DEFAULT_STATE)
  }

  return structuredClone(cachedState)
}

async function saveState(state) {
  cachedState = structuredClone(state)
  await ensureDataDir()
  await writeFile(DATA_FILE, `${JSON.stringify(state, null, 2)}\n`, 'utf8')
}

function createId() {
  return crypto.randomUUID()
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}

export async function findUserByEmail(email) {
  const state = await loadState()
  const normalizedEmail = normalizeEmail(email)
  return state.users.find((user) => user.email === normalizedEmail) || null
}

export async function createUser(userData) {
  const state = await loadState()
  const now = new Date().toISOString()
  const id = createId()
  const user = {
    id,
    _id: id,
    createdAt: now,
    updatedAt: now,
    ...userData,
    name: String(userData.name || '').trim(),
    email: normalizeEmail(userData.email),
    mobile: String(userData.mobile || '').trim(),
  }

  state.users.push(user)
  await saveState(state)
  return structuredClone(user)
}

export async function verifyStoredPassword(user, password, verifier) {
  if (!user) {
    return false
  }

  return verifier(password, user.passwordSalt, user.passwordHash)
}

export async function listResumes(ownerId = null) {
  const state = await loadState()
  const resumes = ownerId
    ? state.resumes.filter((resume) => resume.userId === ownerId)
    : state.resumes

  return structuredClone(
    resumes.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
  )
}

export async function findResumeById(id) {
  const state = await loadState()
  const resume = state.resumes.find((item) => item._id === id || item.id === id) || null
  return structuredClone(resume)
}

export async function findResumesByUserId(userId) {
  return listResumes(userId)
}

export async function createResume(resumeData) {
  const state = await loadState()
  const now = new Date().toISOString()
  const id = createId()
  const resume = {
    id,
    _id: id,
    createdAt: now,
    updatedAt: now,
    ...resumeData,
  }

  state.resumes.push(resume)
  await saveState(state)
  return structuredClone(resume)
}

export async function updateResume(id, updates) {
  const state = await loadState()
  const index = state.resumes.findIndex((item) => item._id === id || item.id === id)

  if (index < 0) {
    return null
  }

  const current = state.resumes[index]
  const next = {
    ...current,
    ...updates,
    _id: current._id,
    id: current.id,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  }

  state.resumes[index] = next
  await saveState(state)
  return structuredClone(next)
}

export async function deleteResume(id) {
  const state = await loadState()
  const index = state.resumes.findIndex((item) => item._id === id || item.id === id)

  if (index < 0) {
    return null
  }

  const [deleted] = state.resumes.splice(index, 1)
  await saveState(state)
  return structuredClone(deleted)
}
