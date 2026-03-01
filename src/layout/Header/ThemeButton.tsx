import React, { useMemo } from 'react'
import { Button, ColorPicker, Divider, Dropdown, theme, type MenuProps } from 'antd'
import { SkinOutlined } from '@ant-design/icons'
import { useTheme } from '#/hooks/useTheme'

const { useToken } = theme

export const ThemeBuuton = () => {
  const { token } = useToken()
  const { theme, primary, setTheme, setThemePrimary } = useTheme()

  const items = useMemo<MenuProps['items']>(() => {
    return [
      {
        key: 'light',
        label: '浅色',
        onClick: () => setTheme('light'),
      },
      {
        key: 'dark',
        label: '深色',
        onClick: () => setTheme('dark'),
      },
      {
        key: 'system',
        label: '跟随系统',
        onClick: () => setTheme('system'),
      },
    ]
  }, [setTheme])

  const contentStyle: React.CSSProperties = {
    backgroundColor: token.colorBgElevated,
    borderRadius: token.borderRadiusLG,
    boxShadow: token.boxShadowSecondary,
  }

  const menuStyle: React.CSSProperties = {
    boxShadow: 'none',
  }

  return (
    <Dropdown
      trigger={['click']}
      menu={{ items, selectable: true, defaultSelectedKeys: [theme] }}
      popupRender={(menu) => (
        <div style={contentStyle}>
          {React.cloneElement(
            menu as React.ReactElement<{
              style: React.CSSProperties
            }>,
            { style: menuStyle },
          )}

          <Divider style={{ margin: 0 }} />

          <div className='flex items-center gap-2 p-2'>
            <ColorPicker
              format='hex'
              value={primary}
              size='small'
              showText
              onChange={(_, css) => {
                setThemePrimary(css)
              }}
            />
            <Button type='text' size='small' onClick={() => setThemePrimary('#1677ff')}>
              默认
            </Button>
          </div>
        </div>
      )}>
      <Button type='text' size='small'>
        <SkinOutlined />
      </Button>
    </Dropdown>
  )
}
