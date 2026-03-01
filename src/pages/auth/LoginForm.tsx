import { useMemo } from 'react'
import { Form, Input, Button } from 'antd'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useLoading } from '#/hooks/useLoading'
import { useAuth } from '#/hooks/useAuth'
import { useMessage } from '#/hooks/useMessage'
import type { FormProps, FormRule } from 'antd'
import type { FormModel } from './index'
import type { LoginFormValues } from '#/types'

interface LoginFormProps {
  onChangeModel: (type: FormModel) => void
}

type RulesKeys = keyof Omit<LoginFormValues, 'rememberMe'>

const LoginForm = ({ onChangeModel }: LoginFormProps) => {
  const { login } = useAuth()
  const { messageApi } = useMessage()
  const navigate = useNavigate()
  const { loading, startLoading, stopLoading } = useLoading()
  const { t } = useTranslation('auth')

  const rules: Record<RulesKeys, FormRule[]> = useMemo(
    () => ({
      email: [
        { required: true, message: t('common.emailRequiredErrorMessage') },
        {
          pattern: /^[A-Za-z0-9\u4e00-\u9fa5]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/,
          message: t('common.emailFormatErrorMessage'),
        },
      ],
      password: [
        { required: true, message: t('common.passwordRequiredErrorMessage') },
        { min: 6, max: 18, message: t('common.passwordLengthErrorMessage') },
      ],
    }),
    [t],
  )

  const onFinish: FormProps<LoginFormValues>['onFinish'] = async (values) => {
    try {
      startLoading()
      await login(values)
      messageApi.success(t('login.loginSuccess'))
      navigate('/')
    } finally {
      stopLoading()
    }
  }

  return (
    <>
      <div className='flex flex-col items-center w-full  gap-1 text-center'>
        <h1 className='text-2xl font-bold'>{t('login.title')}</h1>
        <p className='text-muted-foreground text-sm text-balance'>{t('login.subTitle')}</p>
      </div>

      <Form layout='vertical' autoComplete='off' onFinish={onFinish}>
        <Form.Item label={t('common.email')} name='email' rules={rules.email}>
          <Input placeholder={t('common.emailPlaceholder')} />
        </Form.Item>
        <Form.Item label={t('common.password')} name='password' rules={rules.password}>
          <Input.Password placeholder={t('common.passwordPlaceholder')} />
        </Form.Item>

        <Form.Item label={null}>
          <Button block type='primary' htmlType='submit' loading={loading}>
            {t('login.login')}
          </Button>
        </Form.Item>

        <Form.Item label={null}>
          <p className='text-muted-foreground text-sm text-center'>
            <span>{t('login.promptWords')}</span>
            <span
              className='underline underline-offset-4 cursor-pointer'
              onClick={() => {
                if (loading) return

                onChangeModel('register')
              }}>
              {t('login.register')}
            </span>
          </p>
        </Form.Item>
      </Form>
    </>
  )
}

export default LoginForm
