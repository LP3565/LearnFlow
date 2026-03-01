import React, { useMemo } from 'react'
import { useAuth } from '#/hooks/useAuth'

import { Divider, Dropdown, theme } from 'antd'
import type { MenuProps } from 'antd'
import { UserInfo } from './UserInfo'
import { UserOutlined, UserSwitchOutlined, LogoutOutlined } from '@ant-design/icons'

const { useToken } = theme

const AppUser = () => {
  const { token } = useToken()
  const { logout } = useAuth()

  const items: MenuProps['items'] = useMemo(
    () => [
      {
        key: '1',
        label: '修改信息',
        icon: <UserOutlined />,
      },
      {
        key: '2',
        label: '切换账号',
        icon: <UserSwitchOutlined />,
      },
      {
        type: 'divider',
      },
      {
        key: '3',
        label: '退出登录',
        icon: <LogoutOutlined />,
        style: { color: 'var(--destructive)' },
        onClick: logout,
      },
    ],
    [logout],
  )

  const contentStyle: React.CSSProperties = {
    backgroundColor: token.colorBgElevated,
    borderRadius: token.borderRadiusLG,
    boxShadow: token.boxShadowSecondary,
  }

  const menuStyle: React.CSSProperties = {
    boxShadow: 'none',
  }

  return (
    <section className='w-full p-1 overflow-hidden select-none'>
      <Dropdown
        trigger={['click']}
        menu={{ items }}
        popupRender={(menu) => (
          <div style={{ ...contentStyle, width: '256px' }}>
            <UserInfo />
            <Divider style={{ margin: 0 }} />

            {React.cloneElement(
              menu as React.ReactElement<{
                style: React.CSSProperties
              }>,
              { style: menuStyle },
            )}
          </div>
        )}>
        <div className='w-full  rounded-md transition-all text-sidebar-accent-foreground cursor-pointer hover:bg-sidebar-accent'>
          <UserInfo isVisible />
        </div>
      </Dropdown>
    </section>
  )
}

export default AppUser
