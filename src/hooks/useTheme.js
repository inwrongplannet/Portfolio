import { useEffect, useState } from 'react'

const STORAGE_KEY = 'portfolio-theme'

// index.html sets data-theme before first paint; read it back so React agrees.
const getInitialTheme = () => {
  if (typeof document === 'undefined') return 'day'
  return document.documentElement.dataset.theme === 'night' ? 'night' : 'day'
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === 'night' ? 'day' : 'night'
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // storage can be blocked; the toggle still works for this visit
      }
      return next
    })
  }

  return { theme, toggleTheme }
}
