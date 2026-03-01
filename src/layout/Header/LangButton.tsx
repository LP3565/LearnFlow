import { Button, Dropdown, type MenuProps } from 'antd'
import { TranslationOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '#/app/hooks'
import { selectLang } from '#/store/modules/appSlice'

export const LangButton = () => {
  const { i18n } = useTranslation()
  const lang = useAppSelector(selectLang)

  const langItems: MenuProps['items'] = [
    {
      key: 'zh-CN',
      label: '中文',
      onClick: () => {
        i18n.changeLanguage('zh-CN')
      },
    },
    {
      key: 'en-US',
      label: 'English',
      onClick: () => {
        i18n.changeLanguage('en-US')
      },
    },
  ]

  return (
    <Dropdown menu={{ items: langItems, selectable: true, defaultSelectedKeys: [lang] }} trigger={['hover']}>
      <Button type='text' size='small'>
        <TranslationOutlined />
      </Button>
    </Dropdown>
  )
}
