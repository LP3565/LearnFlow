import { useFullScreen } from '#/hooks/useFullScreen'
import { CompressOutlined, ExpandOutlined } from '@ant-design/icons'
import { IconButton } from './IconButton'

export const FullScreenButton = () => {
  const { isFullScreen, toggleFullScreen } = useFullScreen()

  return (
    <IconButton title={isFullScreen ? '退出全屏' : '全屏'} onClick={toggleFullScreen}>
      {isFullScreen ? <CompressOutlined /> : <ExpandOutlined />}
    </IconButton>
  )
}
