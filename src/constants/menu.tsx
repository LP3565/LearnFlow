import { Translation } from 'react-i18next'

export const MENU_TYPE_MAP: Record<number, React.ReactNode> = {
  0: <Translation ns='menus'>{(t) => t('catalog')}</Translation>,
  1: <Translation ns='menus'>{(t) => t('menu')}</Translation>,
  2: <Translation ns='menus'>{(t) => t('button')}</Translation>,
}

export const MENU_TYPE_COLOR_MAP: Record<number, string> = {
  0: 'blue',
  1: 'green',
  2: 'red',
}
