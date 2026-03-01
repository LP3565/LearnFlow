import { Outlet } from 'react-router-dom'
import { Layout } from 'antd'

import AppSidebar from './Sidebar'
import AppHeader from './Header'
import UserInfoRefresher from './UserInfoRefresher'
import PageTransition from '#/components/PageTransition'

const { Content } = Layout

const AppLayout = () => {
  return (
    <>
      <UserInfoRefresher />
      <Layout className='w-screen h-screen overflow-hidden'>
        <AppSidebar />
        <Layout style={{ background: 'var(--background)' }}>
          <AppHeader />
          <Content className='flex-1 w-full p-4 pt-0 overflow-auto'>
            <PageTransition>
              <Outlet />
            </PageTransition>
          </Content>
        </Layout>
      </Layout>
    </>
  )
}

export default AppLayout
