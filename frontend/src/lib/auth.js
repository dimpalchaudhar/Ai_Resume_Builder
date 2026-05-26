const TOKEN_STORAGE_KEY = 'token'
const USER_STORAGE_KEY = 'user'

export function getToken() {
  if (typeof window === 'undefined') {
    return null
  }
  return window.localStorage.getItem(TOKEN_STORAGE_KEY)
}

export function getUser() {
  if (typeof window === 'undefined') {
    return null
  }

  const raw = window.localStorage.getItem(USER_STORAGE_KEY)
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function isAuthenticated() {
  return Boolean(getToken())
}

export function signIn(token, user = null) {
  if (typeof window === 'undefined') {
    return
  }

  localStorage.setItem(TOKEN_STORAGE_KEY, token)
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user || { token }))
  window.dispatchEvent(new Event('auth-changed'))
}

export function getUserId() {
  return getUser()?.id ?? null
}

export function signOut() {
  if (typeof window === 'undefined') {
    return
  }
  localStorage.removeItem(TOKEN_STORAGE_KEY)
  localStorage.removeItem(USER_STORAGE_KEY)
  window.dispatchEvent(new Event('auth-changed'))
}
