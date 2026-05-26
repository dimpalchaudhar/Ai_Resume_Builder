import axios from 'axios'
import { getToken } from './auth'

const API_BASE_URL = '/api'

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`
  const token = getToken()

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  })

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const payload = isJson ? await response.json() : null

  if (!response.ok) {
    const message = payload?.message || response.statusText || 'Request failed'
    throw new Error(message)
  }

  return payload
}

export const resumeApi = {
  async getByUserId(userId) {
    return await request(`/resume/${userId}`)
  },

  async save(userId, resumeData) {
    return await request('/resume/save', {
      method: 'POST',
      body: JSON.stringify({ userId, resumeData }),
    })
  },

  async delete(resumeId) {
    if (!resumeId) {
      throw new Error('Resume id is required for delete')
    }

    const url = `${API_BASE_URL}/resume/${encodeURIComponent(resumeId)}`
    const response = await axios.delete(url)
    return response.data
  },
}

export const authApi = {
  signup: (data) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  login: (data) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  test: () => request('/auth/test'),
}

export const aiApi = {
  enhance: (content, section) =>
    request('/ai/enhance', {
      method: 'POST',
      body: JSON.stringify({ content, text: content, section }),
    }),
}

export const testApi = {
  getStatus: () => request('/test'),
}
