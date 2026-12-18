import { useEffect, useState } from 'react'

const KEY = 'salixes-theme'

// Keeps the design (colour theme) and mode (dark/light) on <html> and remembers them.
export default function useTheme() {
  const root = document.documentElement
  const [theme, setTheme] = useState(() => ({
    design: root.dataset.design || 'orange',
    mode: root.dataset.mode || 'dark',
  }))

  useEffect(() => {
    root.dataset.design = theme.design
    root.dataset.mode = theme.mode
    try {
      localStorage.setItem(KEY, JSON.stringify({ d: theme.design, m: theme.mode }))
    } catch {
      /* storage can be blocked, ignore */
    }
  }, [root, theme])

  const setDesign = (design) => setTheme((t) => ({ ...t, design }))
  const toggleMode = () =>
    setTheme((t) => ({ ...t, mode: t.mode === 'dark' ? 'light' : 'dark' }))

  return { ...theme, setDesign, toggleMode }
}
