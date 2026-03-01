import { useCallback, useEffect, useRef, useState } from 'react'
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Input, Space, Table, Tag, Switch, Tooltip, Popconfirm } from 'antd'
import { useTranslation } from 'react-i18next'
import { useMenuModal } from './useMenuModal'
import { useLoading } from '#/hooks/useLoading'
import { getMenuList, deleteMenu, patchMenuIsEnabled } from '#/services/api/menus'
import { MENU_TYPE_MAP, MENU_TYPE_COLOR_MAP } from '#/constants/menu'

import { PageContainer } from '#/components/PageContainer'
import MenuFormModal from './MenuFormModal'

import type { Menu, MenuSearchParams } from '#/types'
import type { TableProps } from 'antd'
import { useMessage } from '#/hooks/useMessage'

const MenusPage = () => {
  const { open, openModal, closeModal, editRecord } = useMenuModal()
  const { messageApi } = useMessage()
  const { loading, startLoading, stopLoading } = useLoading(false)
  const isMounted = useRef(false)
  const [searchParams, setSearchParams] = useState<MenuSearchParams>({ name: '' })
  const [menuList, setMenuList] = useState<Menu[]>([])
  const { t } = useTranslation('menus')
  const { t: $t } = useTranslation('common')

  const fetchMenuList = useCallback(async () => {
    try {
      startLoading()
      const result = await getMenuList(searchParams)
      if (!isMounted.current) return
      setMenuList(result.data)
    } finally {
      stopLoading()
    }
  }, [startLoading, stopLoading, searchParams])

  const handleDelete = useCallback(
    async (id: string) => {
      await deleteMenu(id)
      messageApi.success($t('deletionSuccessful'))
      fetchMenuList()
    },
    [messageApi, fetchMenuList, $t],
  )

  const handleIsEnabledChange = useCallback(
    async (id: string, checked: boolean) => {
      await patchMenuIsEnabled(id, checked)
      messageApi.success(checked ? $t('activationSuccessful') : $t('disablingSuccessful'))
      fetchMenuList()
    },
    [fetchMenuList, messageApi, $t],
  )

  const columns: TableProps<Menu>['columns'] = [
    {
      title: t('menuName'),
      dataIndex: 'name',
      align: 'center',
      width: 180,
    },
    {
      title: t('menuType'),
      dataIndex: 'type',
      render: (type: Menu['type']) => {
        return <Tag color={MENU_TYPE_COLOR_MAP[type]}>{MENU_TYPE_MAP[type]}</Tag>
      },
      align: 'center',
      width: 100,
    },
    {
      title: t('menuPath'),
      dataIndex: 'path',
      align: 'center',
      render: (path) => path || '-',
      width: 140,
    },
    {
      title: t('menuComponent'),
      dataIndex: 'component',
      align: 'center',
      render: (component) => component || '-',
      width: 180,
      ellipsis: true,
    },
    {
      title: t('menuKey'),
      dataIndex: 'buttonKey',
      align: 'center',
      render: (buttonKey) => buttonKey || '-',
      width: 120,
    },
    {
      title: t('menuDescription'),
      dataIndex: 'description',
      ellipsis: true,
      width: 180,
      align: 'center',
      render: (description) => description || '-',
    },
    {
      title: t('menuStatus'),
      dataIndex: 'isEnabled',
      align: 'center',
      width: 100,
      render: (isEnabled, record) => (
        <Switch value={isEnabled} onChange={(checked) => handleIsEnabledChange(record._id, checked)} />
      ),
    },
    {
      title: $t('creationTime'),
      dataIndex: 'createdAt',
      width: 160,
      align: 'center',
    },
    {
      title: $t('updateTime'),
      dataIndex: 'updatedAt',
      width: 160,
      align: 'center',
    },
    {
      title: $t('operate'),
      key: 'actions',
      align: 'center',
      fixed: 'right',
      width: 120,
      render: (_, record) => {
        return (
          <Space>
            <Tooltip title={$t('edit')}>
              <Button type='link' icon={<EditOutlined />} onClick={() => openModal(record)} />
            </Tooltip>

            <Popconfirm
              title={t('deletePopconfirmTitle')}
              description={t('deletePopconfirmDescription')}
              okText={$t('confirm')}
              cancelText={$t('cancel')}
              onConfirm={() => handleDelete(record._id)}>
              <Tooltip title={$t('delete')}>
                <Button type='link' danger icon={<DeleteOutlined />} />
              </Tooltip>
            </Popconfirm>
          </Space>
        )
      },
    },
  ]

  useEffect(() => {
    isMounted.current = true
    fetchMenuList()

    return () => {
      isMounted.current = false
    }
  }, [fetchMenuList])

  const handleFormSuccess = () => {
    fetchMenuList()
  }

  const searchContext = (
    <div className='flex'>
      <Space>
        <Input
          placeholder={t('nameSearchPlaceholder')}
          allowClear
          onChange={(e) => setSearchParams({ name: e.target.value })}
        />
      </Space>
    </div>
  )

  const extraContext = (
    <Button type='primary' icon={<PlusOutlined />} onClick={() => openModal()}>
      {t('addMenu')}
    </Button>
  )

  return (
    <>
      <PageContainer search={searchContext} extra={extraContext}>
        <Table<Menu>
          rowKey={'_id'}
          columns={columns}
          dataSource={menuList}
          size='middle'
          scroll={{ x: '100%' }}
          loading={loading}
          pagination={false}
        />
      </PageContainer>
      <MenuFormModal open={open} editRecord={editRecord} onClose={closeModal} onSuccess={handleFormSuccess} />
    </>
  )
}

export default MenusPage
