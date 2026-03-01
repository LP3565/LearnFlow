import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'
import NotFoundSvg from '#/assets/images/othre/404.svg?url'

const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <div className='flex flex-col justify-center items-center gap-2 w-screen h-screen overflow-hidden'>
      <img src={NotFoundSvg} alt='404 Not Found!' className='w-60 h-60' />
      <p className='text-muted-foreground text-xs'>抱歉，未找到您访问的页面！</p>
      <Button type='primary' className='w-32' onClick={() => navigate(-1)}>
        返回
      </Button>
    </div>
  )
}

export default NotFoundPage
