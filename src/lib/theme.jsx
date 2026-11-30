import { createContext, useCallback, useContext, useEffect, useState } from 'react'

// Same localStorage key as the original theme.js, so dark mode stays in sync with the legacy pages.
const ThemeContext = createContext({ dark: false, setDark: () => {} })

export function ThemeProvider({ children }) {
  const [dark, setDarkState] = useState(() => localStorage.getItem('theme') === 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light')
    document.body.classList.toggle('dark', dark)
  }, [dark])

  const setDark = useCallback((value) => {
    localStorage.setItem('theme', value ? 'dark' : 'light')
    setDarkState(value)
  }, [])

  return <ThemeContext.Provider value={{ dark, setDark }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
