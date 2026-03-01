import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { shallowEqual } from 'react-redux'
import { DynamicIcon } from 'lucide-react/dynamic'
import { useAppSelector } from '#/app/hooks'
import { selectTreeMenus, selectParentKeysByPath } from '#/store/modules/authSlice'
import { Menu, type MenuProps } from 'antd'
import type { Menu as MenuType } from '#/types'

const AppMenu: React.FC = () => {
  const treeMenus = useAppSelector(selectTreeMenus)
  const navigate = useNavigate()
  const location = useLocation()
  const parentKeys = useAppSelector((state) => selectParentKeysByPath(state, location.pathname), shallowEqual)
  const [openKeys, setOpenKeys] = useState<string[]>([])

  useEffect(() => {
    setOpenKeys(parentKeys)
  }, [parentKeys])

  const items = useMemo(() => {
    const buildItemsFormMenus = (menus: MenuType[]): any[] =>
      menus.map((menu) => ({
        key: menu.path || menu._id,
        label: menu.name,
        type: menu.parent === null ? 'group' : undefined,
        icon: menu.icon ? <DynamicIcon key={menu.name} name={menu.icon} size={16} /> : undefined,
        children: menu.children && menu.children.length ? buildItemsFormMenus(menu.children) : undefined,
      }))

    return buildItemsFormMenus(treeMenus)
  }, [treeMenus])

  const onClick: MenuProps['onClick'] = (e) => {
    navigate(e.key)
  }
  const handleOpenChange: MenuProps['onOpenChange'] = (openKeys) => {
    setOpenKeys(openKeys)
  }

  return (
    <div className='flex-1 w-full  overflow-y-auto overflow-x-hidden'>
      <Menu
        style={{ width: '100%', background: 'var(--sidebar)', border: 'none' }}
        inlineIndent={16}
        selectedKeys={[location.pathname]}
        openKeys={openKeys}
        mode='inline'
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        items={items}
        onClick={onClick}
        onOpenChange={handleOpenChange}
      />
    </div>
  )
}

export default AppMenu
