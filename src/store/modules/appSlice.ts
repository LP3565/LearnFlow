import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '#/store'
import type { Langs } from '#/types/i18n'
import type { Theme } from '#/types/app'

interface AppState {
  lang: Langs
  theme: Theme
  themePrimary?: string
  collapsed: boolean
}

const initialState: AppState = {
  lang: 'zh-CN',
  theme: 'system',
  themePrimary: '#1677ff',
  collapsed: false,
}

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLang(state, action: PayloadAction<Langs>) {
      state.lang = action.payload
    },
    setTheme(state, action: PayloadAction<Theme>) {
      state.theme = action.payload
    },
    setThemePrimary(state, action: PayloadAction<string | undefined>) {
      state.themePrimary = action.payload
    },
    setCollapsed(state) {
      state.collapsed = !state.collapsed
    },
  },
})

export const { setLang, setTheme, setThemePrimary, setCollapsed } = appSlice.actions

export const selectLang = (state: RootState) => state.app.lang
export const selectTheme = (state: RootState) => state.app.theme
export const selectThemePrimary = (state: RootState) => state.app.themePrimary
export const selectCollapsed = (state: RootState) => state.app.collapsed

export default appSlice.reducer
