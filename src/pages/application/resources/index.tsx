import { PageContainer } from '#/components/PageContainer'
import { PlusOutlined } from '@ant-design/icons'
import { Button } from 'antd'

import Search from './Search'

const ResourcesPage = () => {
  return (
    <PageContainer
      search={<Search />}
      extra={
        <Button type='primary' icon={<PlusOutlined />}>
          Add Resources
        </Button>
      }>
      <div>资源库</div>
    </PageContainer>
  )
}

export default ResourcesPage
