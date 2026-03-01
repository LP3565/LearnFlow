import i18n from './i18n'
import { store } from '#/store'
import { setLang } from './store/modules/appSlice'
import type { Langs } from './types/i18n'

store.dispatch(setLang((i18n.language as Langs) || 'zh'))

i18n.on('languageChanged', (lng) => {
  store.dispatch(setLang(lng as Langs))
})
