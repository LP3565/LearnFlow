import { Badge } from 'antd'
import { IconButton } from './IconButton'
import { BellOutlined } from '@ant-design/icons'

export const NotificationsButton = () => {
  return (
    <>
      <IconButton title='通知'>
        <Badge count={5} size='small'>
          <BellOutlined />
        </Badge>
      </IconButton>
    </>
  )
}
