import { useState, lazy, Suspense } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '#/hooks/useAuth'
import { Spin } from 'antd'

import AuthLogo from './Logo'
import LoginForm from './LoginForm'
import LoginSide from './Side'

export type FormModel = 'login' | 'register'

const RegisterForm = lazy(() => import('./RegisterForm'))

const LoginPage = () => {
  const [formModel, setFormModel] = useState<FormModel>('login')
  const { isAuth } = useAuth()

  if (isAuth) return <Navigate to='/' replace />

  const handleChangeFormModel = (type: FormModel) => {
    setFormModel(type)
  }

  const formContent =
    formModel === 'login' ? (
      <LoginForm onChangeModel={handleChangeFormModel} />
    ) : (
      <Suspense fallback={<Spin />}>
        <RegisterForm onChangeModel={handleChangeFormModel} />
      </Suspense>
    )

  return (
    <div className='w-screen h-screen overflow-hidden flex '>
      <LoginSide />
      <div className='flex flex-col w-1/2 h-full p-6 md:p-10'>
        <AuthLogo />

        <div className='flex-1 flex flex-col justify-center items-center'>
          <div className='flex flex-col gap-6 w-full max-w-xs'>{formContent}</div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
