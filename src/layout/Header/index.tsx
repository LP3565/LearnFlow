import { Button, Divider, Breadcrumb } from 'antd'
import { LayoutOutlined, RightOutlined } from '@ant-design/icons'
import { NavigationSearch } from './NavigationsSearch'
import { RefreshButton } from './RefreshButton'
import { LangButton } from './LangButton'
import { NotificationsButton } from './NotificationButton'
import { ThemeBuuton } from './ThemeButton'
import { SettingButton } from './SettingButton'
import { FullScreenButton } from './FullScreenButton'
import { useAppDispatch, useAppSelector } from '#/app/hooks'
import { selectParentsByPath } from '#/store/modules/authSlice'
import { useLocation } from 'react-router-dom'
import { setCollapsed } from '#/store/modules/appSlice'

const AppHeader = () => {
  const location = useLocation()
  const menuParents = useAppSelector((state) => selectParentsByPath(state, location.pathname))
  const dispatch = useAppDispatch()

  const names = menuParents.map((parent) => ({ title: parent.name }))

  return (
    <header className='flex items-center w-full h-16 px-4'>
      <section className='flex items-center'>
        <Button type='text' size='small' onClick={() => dispatch(setCollapsed())}>
          <LayoutOutlined />
        </Button>
        <Divider type='vertical' />
        <Breadcrumb separator={<RightOutlined />} items={names} />
      </section>

      <section className='flex-1 flex justify-end items-center gap-2'>
        <NavigationSearch />
        <RefreshButton />
        <LangButton />
        <NotificationsButton />
        <FullScreenButton />
        <ThemeBuuton />
        <SettingButton />
      </section>
    </header>
  )
}

export default AppHeader
