import type { Theme } from '#/types/app'
import { createContext } from 'react'

type ThemeContextType = {
  theme: Theme
  realTheme: 'light' | 'dark'
  primary?: string
  setTheme: (theme: Theme) => void
  setThemePrimary: (color: string) => void
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)
