/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import zhCN from '#/locales/zh'
import enUS from '#/locales/en'

export const resources = {
  'zh-CN': zhCN,
  'en-US': enUS,
}

const nsArray = Object.values(resources).flatMap((locale) => Object.keys(locale))
const nsSet = new Set(nsArray)

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    // 使用哪个语音，如果使用了i18next-browser-languagedetector 则无需设置
    // lng: 'zh',
    fallbackLng: 'zh-CN', // 出错了退回到哪个语音
    interpolation: {
      escapeValue: false, // 防御 XSS 攻击, 由于 React 已经帮我们做了所以可以直接不启用
    },
    detection: {
      order: ['localStorage', 'navigator'], // 先读本地存储，再读浏览器语言
      caches: ['localStorage'], // 记住用户上次选择
    },
    // 命名空间数组
    ns: [...nsSet],
    // 默认的命名空间
    defaultNS: 'common',
  })

export default i18n
