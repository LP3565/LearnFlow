import { useNavigate } from 'react-router-dom'
import { SyncOutlined } from '@ant-design/icons'
import { IconButton } from './IconButton'

export const RefreshButton = () => {
  const navigate = useNavigate()

  return (
    <IconButton title='刷新' onClick={() => navigate(0)}>
      <SyncOutlined />
    </IconButton>
  )
}
