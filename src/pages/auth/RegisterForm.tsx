import { useMemo } from 'react'
import { Form, Input, Button } from 'antd'
import { useTranslation } from 'react-i18next'
import { postRegister } from '#/services/api/auth'
import { useLoading } from '#/hooks/useLoading'
import { useMessage } from '#/hooks/useMessage'
import type { FormProps, FormRule } from 'antd'
import type { RegisterFormValues } from '#/types'

import type { FormModel } from './index'

interface RegisterFormProps {
  onChangeModel: (type: FormModel) => void
}

type RulesKeys = keyof Omit<RegisterFormValues, 'role'>

const RegisterForm = ({ onChangeModel }: RegisterFormProps) => {
  const [form] = Form.useForm()
  const { messageApi } = useMessage()
  const { loading, startLoading, stopLoading } = useLoading()
  const { t } = useTranslation('auth')

  const rules: Record<RulesKeys, FormRule[]> = useMemo(
    () => ({
      name: [{ required: true, message: t('common.nameRequiredErrorMessage') }],
      email: [
        { required: true, message: t('common.emailRequiredErrorMessage') },
        {
          pattern: /^[A-Za-z0-9\u4e00-\u9fa5]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/,
          message: t('common.emailFormatErrorMessage'),
        },
      ],
      password: [
        { required: true, message: t('common.passwordRequiredErrorMessage') },
        { min: 8, max: 18, message: t('common.passwordLengthErrorMessage') },
      ],
      confirmPassword: [
        { required: true, message: t('common.confirmPasswordRequiredErrorMessage') },
        ({ getFieldValue }) => ({
          validator(_, value) {
            if (!value || getFieldValue('password') === value) {
              return Promise.resolve()
            }

            return Promise.reject(new Error(t('common.confirmPasswordFormatErrorMessage')))
          },
        }),
      ],
    }),
    [t],
  )

  const onFinish: FormProps<RegisterFormValues>['onFinish'] = async (values) => {
    try {
      startLoading()
      await postRegister({ ...values, role: 'learner' })
      messageApi.success(t('register.registerSuccess'))
      form.resetFields()
    } finally {
      stopLoading()
    }
  }

  return (
    <>
      <div className='flex flex-col items-center w-full  gap-1'>
        <h1 className='text-2xl font-bold'>{t('register.title')}</h1>
        <p className='text-muted-foreground text-sm text-balance'>{t('register.subTitle')}</p>
      </div>

      <Form form={form} layout='vertical' autoComplete='off' onFinish={onFinish}>
        <Form.Item label={t('common.name')} name='name' rules={rules.name}>
          <Input placeholder={t('common.namePlaceholder')} />
        </Form.Item>

        <Form.Item label={t('common.email')} name='email' rules={rules.email}>
          <Input placeholder={t('common.emailPlaceholder')} />
        </Form.Item>

        <Form.Item label={t('common.password')} name='password' rules={rules.password}>
          <Input.Password placeholder={t('common.passwordPlaceholder')} />
        </Form.Item>

        <Form.Item label={t('common.confirmPassword')} name='confirmPassword' rules={rules.confirmPassword}>
          <Input.Password placeholder={t('common.confirmPasswordPlaceholder')} />
        </Form.Item>

        <Form.Item label={null}>
          <Button block type='primary' htmlType='submit' loading={loading}>
            {t('register.register')}
          </Button>
        </Form.Item>

        <Form.Item label={null}>
          <p className='text-muted-foreground text-sm text-center'>
            <span>{t('register.promptWords')}</span>
            <span
              className='underline underline-offset-4 cursor-pointer'
              onClick={() => {
                if (loading) return
                onChangeModel('login')
              }}>
              {t('register.login')}
            </span>
          </p>
        </Form.Item>
      </Form>
    </>
  )
}

export default RegisterForm
