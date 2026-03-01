import { useRouteError, isRouteErrorResponse } from 'react-router-dom'
import { Button } from 'antd'
import { ReloadOutlined } from '@ant-design/icons'
import ErrorSvg from '#/assets/images/othre/error.svg?url'

const RootError = () => {
  const error = useRouteError()
  const classedName = 'text-red-600 text-sm'

  let errorContent = <p className={classedName}>未知错误</p>

  if (isRouteErrorResponse(error)) {
    errorContent = (
      <p className={classedName}>
        {error.status} {error.statusText}
      </p>
    )
  }

  if (error instanceof Error) {
    errorContent = <p className={classedName}> {error.message} </p>
  }

  return (
    <div className='flex flex-col justify-center items-center gap-2 w-screen h-screen overflow-hidden'>
      <img src={ErrorSvg} alt='error' className='w-60 h-32' />
      {errorContent}
      <Button type='link' icon={<ReloadOutlined />} onClick={() => window.location.reload()}>
        重试
      </Button>
    </div>
  )
}

export default RootError
