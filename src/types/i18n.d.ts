import { resources } from '#/i18n'

export type Locales = typeof resources

export type Langs = keyof Locales

// 提取第二层类型（命名空间对象类型）
export type LocaleNamespaces = Locales[keyof Locales]

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNs: 'auth'
    resources: LocaleNamespaces
  }
}
