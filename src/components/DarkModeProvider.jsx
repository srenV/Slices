import { useState, useEffect, useCallback } from 'react'
import { DarkModeContext } from '../contexts/DarkModeContext'

function getSystemDark() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function DarkModeProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    if (typeof window === 'undefined') return 'system'
    const saved = localStorage.getItem('slices-theme')
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved
    return 'system'
  })

  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('slices-theme')
    if (saved === 'light') return false
    if (saved === 'dark') return true
    return getSystemDark()
  })

  useEffect(() => {
    localStorage.setItem('slices-theme', mode)
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [mode, dark])

  useEffect(() => {
    if (mode !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => setDark(e.matches)
    mq.addEventListener('change', handleChange)
    setDark(mq.matches)
    return () => mq.removeEventListener('change', handleChange)
  }, [mode])

  const setMode = useCallback((next) => {
    setModeState(next)
    if (next === 'system') {
      setDark(getSystemDark())
    } else {
      setDark(next === 'dark')
    }
  }, [])

  return (
    <DarkModeContext.Provider value={{ mode, setMode, dark }}>
      {children}
    </DarkModeContext.Provider>
  )
}
