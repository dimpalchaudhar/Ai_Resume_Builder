import { useEffect, useState } from 'react'

const STORAGE_KEY = 'ai-resume-theme'
const SYSTEM_MODE = 'system'
const LIGHT_MODE = 'light'
const DARK_MODE = 'dark'

function getStoredPreference() {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return SYSTEM_MODE
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === LIGHT_MODE || stored === DARK_MODE || stored === SYSTEM_MODE) {
      return stored
    }
  } catch {
    // ignore read errors
  }

  return SYSTEM_MODE
}

function getSystemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return LIGHT_MODE
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK_MODE : LIGHT_MODE
}

function applyTheme(themePreference) {
  const resolvedTheme = themePreference === SYSTEM_MODE ? getSystemTheme() : themePreference
  document.documentElement.classList.toggle('dark', resolvedTheme === DARK_MODE)
  document.documentElement.dataset.theme = resolvedTheme
  return resolvedTheme
}

export default function useTheme() {
  const [theme, setTheme] = useState(getStoredPreference)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)
  const resolvedTheme = theme === SYSTEM_MODE ? systemTheme : theme

  useEffect(() => {
    applyTheme(resolvedTheme)

    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // ignore write errors
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      if (theme === SYSTEM_MODE) {
        setSystemTheme(getSystemTheme())
      }
    }

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)
    } else {
      mediaQuery.addListener(handleChange)
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleChange)
      } else {
        mediaQuery.removeListener(handleChange)
      }
    }
  }, [theme, resolvedTheme])

  return {
    theme,
    setTheme,
    resolvedTheme,
    isDark: resolvedTheme === DARK_MODE,
    isSystem: theme === SYSTEM_MODE,
  }
}
