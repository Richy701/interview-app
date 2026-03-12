import React, { createContext, useContext, useLayoutEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import ErrorBoundary from './components/ui/error-boundary'
import './index.css'

type Theme = "dark" | "light"
const ThemeContext = createContext<{theme: Theme, setTheme: (t: Theme) => void} | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("daf-theme") as Theme) || "dark")

  useLayoutEffect(() => {
    const root = window.document.documentElement
    root.classList.add("disable-transitions")
    root.classList.remove("light", "dark")
    root.classList.add(theme)
    localStorage.setItem("daf-theme", theme)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove("disable-transitions")
      })
    })
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme: (t) => setTheme(t) }}>
      {children}
    </ThemeContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within a ThemeProvider")
  return context
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </ThemeProvider>
  </React.StrictMode>
)
