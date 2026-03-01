import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Space, Input, Table, type TableProps, Tooltip, Popconfirm } from 'antd'
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'

import { PageContainer } from '#/components/PageContainer'
import { useFormModal } from '#/hooks/useFormModal'
import RoleFormModal from './RoleFormModal'
import { useLoading } from '#/hooks/useLoading'
import { getRolesList, deleteRoleById } from '#/services/api/roles'
import type { QueryRolesParams, Role } from '#/types'
import { useMessage } from '#/hooks/useMessage'
import { ShowTotal } from '#/components/ShowTotal'

const RolesPage = () => {
  const { open, editRecord, openModal, closeModal } = useFormModal<Role>()
  const { startLoading, stopLoading } = useLoading()
  const { messageApi } = useMessage()
  const isMounted = useRef(false)
  const [rolesList, setRolesList] = useState<Role[]>([])
  const [searchParams, setSearchParams] = useState<QueryRolesParams>({
    name: '',
    page: 1,
    limit: 10,
    sortField: undefined,
    sortOrder: undefined,
  })
  const [total, setTotal] = useState(0)
  const { t } = useTranslation('roles')
  const { t: $t } = useTranslation('common')

  const fetchRolesList = useCallback(async () => {
    try {
      startLoading()
      const result = await getRolesList(searchParams)
      if (!isMounted.current) return

      setTotal(result.meta.total)
      setRolesList(result.data)
    } finally {
      stopLoading()
    }
  }, [searchParams, startLoading, stopLoading])

  const handleDelete = useCallback(
    async (id: string) => {
      await deleteRoleById(id)
      messageApi.success($t('deletionSuccessful'))
      fetchRolesList()
    },
    [messageApi, fetchRolesList, $t],
  )

  const columns = useMemo<TableProps<Role>['columns']>(
    () => [
      {
        title: $t('serialNumber'),
        key: 'index',
        align: 'center',
        render: (_, __, index) => (searchParams.page - 1) * searchParams.limit! + index + 1,
      },
      {
        title: t('roleName'),
        dataIndex: 'name',
        align: 'center',
      },
      {
        title: t('roleDescription'),
        dataIndex: 'description',
        align: 'center',
      },
      {
        title: $t('creationTime'),
        dataIndex: 'createdAt',
        align: 'center',
        sorter: true,
      },
      {
        title: $t('updateTime'),
        dataIndex: 'updatedAt',
        align: 'center',
        sorter: true,
      },
      {
        title: $t('operate'),
        key: 'actions',
        align: 'center',
        render: (_, record) => (
          <Space>
            <Tooltip title={$t('edit')}>
              <Button type='link' icon={<EditOutlined />} onClick={() => openModal(record)} />
            </Tooltip>
            <Popconfirm
              title={t('deletePopconfirmTitle')}
              description={t('deletePopconfirmDescription')}
              onConfirm={() => handleDelete(record._id)}>
              <Tooltip title={$t('delete')}>
                <Button type='link' danger icon={<DeleteOutlined />} />
              </Tooltip>
            </Popconfirm>
          </Space>
        ),
      },
    ],
    [searchParams, openModal, handleDelete, $t, t],
  )

  const handleFormSuccess = () => {
    fetchRolesList()
  }

  const handleTableChange: TableProps<Role>['onChange'] = (pagination, _filters, sorter) => {
    setSearchParams((pre) => ({
      ...pre,
      page: pagination.current || 1,
      limit: pagination.pageSize || 10,
      sortField: Array.isArray(sorter) ? undefined : sorter?.field,
      sortOrder: Array.isArray(sorter) ? undefined : sorter?.order,
    }))
  }

  useEffect(() => {
    isMounted.current = true
    fetchRolesList()

    return () => {
      isMounted.current = false
    }
  }, [fetchRolesList])

  const extraContext = (
    <Button type='primary' icon={<PlusOutlined />} onClick={() => openModal()}>
      {t('addRole')}
    </Button>
  )

  const searchContext = (
    <div>
      <Space>
        <Input
          placeholder={t('roleNameSearchPlaceholder')}
          onChange={(e) => setSearchParams((pre) => ({ ...pre, name: e.target.value }))}
        />
      </Space>
    </div>
  )

  return (
    <>
      <PageContainer search={searchContext} extra={extraContext}>
        <Table
          rowKey={'_id'}
          dataSource={rolesList}
          columns={columns}
          onChange={handleTableChange}
          pagination={{
            current: searchParams.page,
            pageSize: searchParams.limit,
            total: total,
            showTotal: (total) => <ShowTotal page={searchParams.page} total={total} />,
            showPrevNextJumpers: true,
            showQuickJumper: true,
            showSizeChanger: true,
          }}
          size='middle'
        />
      </PageContainer>
      <RoleFormModal open={open} editRecord={editRecord} onClose={closeModal} onSuccess={handleFormSuccess} />
    </>
  )
}

export default RolesPage
