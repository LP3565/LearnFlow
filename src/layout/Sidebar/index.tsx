import { Layout } from 'antd'
import AppLogo from '../Logo'
import AppMenu from '../Menu'
import AppUser from '../User'
import { useAppSelector } from '#/app/hooks'
import { selectCollapsed } from '#/store/modules/appSlice'

const { Sider } = Layout

const AppSidebar = () => {
  const collapsed = useAppSelector(selectCollapsed)

  return (
    <Sider
      collapsed={collapsed}
      style={{
        background: 'var(--sidebar)',
        border: '1px solid var(--sidebar-border)',
      }}
      width={256}>
      <div className='flex flex-col h-full overflow-hidden'>
        <AppLogo collapsed={collapsed} />
        <AppMenu />
        <AppUser />
      </div>
    </Sider>
  )
}

export default AppSidebar
