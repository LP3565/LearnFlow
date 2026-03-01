import { ConfigProvider, theme as antdTheme, type ThemeConfig } from 'antd'
import { useTheme } from '#/hooks/useTheme'
import { useMemo } from 'react'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'

import 'dayjs/locale/zh-cn'
import { useAppSelector } from '#/app/hooks'
import { selectLang } from '#/store/modules/appSlice'

export const AntdCOnfigProvider = ({ children }: { children: React.ReactNode }) => {
  const { realTheme, primary } = useTheme()
  const lang = useAppSelector(selectLang)

  const localsMap = {
    'zh-CN': zhCN,
    'en-US': enUS,
  }

  const config = useMemo<ThemeConfig>(() => {
    const themeMap = {
      light: antdTheme.defaultAlgorithm,
      dark: antdTheme.darkAlgorithm,
    }

    return {
      algorithm: themeMap[realTheme],
      token: {
        colorPrimary: primary,
      },
      components: {
        Table: {
          headerBg: 'var(--table-header-bg)',
        },
      },
    }
  }, [realTheme, primary])

  return (
    <ConfigProvider theme={config} locale={localsMap[lang]}>
      {children}
    </ConfigProvider>
  )
}
