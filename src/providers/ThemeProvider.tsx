import { useCallback, useEffect } from 'react'
import { ThemeContext } from '#/contexts/ThemeContext'
import { useAppDispatch, useAppSelector } from '#/app/hooks'
import {
  selectTheme,
  selectThemePrimary,
  setTheme as setThemeAction,
  setThemePrimary as setThemePrimaryAction,
} from '#/store/modules/appSlice'
import type { Theme } from '#/types/app'

import { AntdCOnfigProvider } from './AntdConfigProvider'

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch()
  const theme = useAppSelector(selectTheme)
  const primary = useAppSelector(selectThemePrimary)

  const getRealTheme = useCallback(() => {
    if (theme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return theme
  }, [theme])

  useEffect(() => {
    const realTheme = getRealTheme()
    document.documentElement.dataset.theme = realTheme
    document.documentElement.classList.remove('dark', 'light')
    if (realTheme === 'dark') {
      document.documentElement.classList.add('dark')
    }
  }, [getRealTheme])

  useEffect(() => {
    if (theme !== 'system') return
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handler = (e: MediaQueryListEvent) => {
      document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'
    }
    mediaQuery.addEventListener('change', handler)

    return () => {
      mediaQuery.removeEventListener('change', handler)
    }
  }, [theme])

  const setTheme = (theme: Theme) => {
    dispatch(setThemeAction(theme))
  }

  const setThemePrimary = (color: string) => {
    dispatch(setThemePrimaryAction(color))
  }

  return (
    <ThemeContext.Provider value={{ theme, realTheme: getRealTheme(), primary, setTheme, setThemePrimary }}>
      <AntdCOnfigProvider>{children}</AntdCOnfigProvider>
    </ThemeContext.Provider>
  )
}
