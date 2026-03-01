import { PageContainer } from '#/components/PageContainer'
import { ShowTotal } from '#/components/ShowTotal'
import { useLoading } from '#/hooks/useLoading'
import { getUserList, patchUserRoleById, deleteUserById } from '#/services/api/users'
import type { QueryUsersParams, Role, UserItem } from '#/types'
import { Button, Input, Popconfirm, Select, Space, Table, Tooltip, type TableProps } from 'antd'
import { useCallback, useEffect, useRef, useState } from 'react'
import { getRolesList } from '#/services/api/roles'
import { useMessage } from '#/hooks/useMessage'
import { DeleteOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'

const UsersPage = () => {
  const isMounted = useRef(false)
  const { messageApi } = useMessage()
  const { loading, startLoading, stopLoading } = useLoading()
  const { loading: updateRoleLoading, setLoading: setUpdateRoleLoading } = useLoading()
  const [searchParams, setSearchParams] = useState<QueryUsersParams>({
    page: 1,
    limit: 10,
    name: '',
    email: '',
    sortField: undefined,
    sortOrder: undefined,
  })
  const [userList, setUserList] = useState<UserItem[]>([])
  const [total, setTotal] = useState(0)
  const [roleList, setRoleList] = useState<Role[]>([])
  const { t } = useTranslation('users')
  const { t: $t } = useTranslation('common')

  const handleUpdateUserRole = async (roleId: string, id: string) => {
    try {
      setUpdateRoleLoading(true)
      await patchUserRoleById(roleId, id)
      messageApi.success(t('editRoleSuccess'))
      fetchUserList()
    } finally {
      setUpdateRoleLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    await deleteUserById(id)
    messageApi.success($t('deletionSuccessful'))
    fetchUserList()
  }

  const columns: TableProps<UserItem>['columns'] = [
    {
      title: $t('serialNumber'),
      key: 'index',
      align: 'center',
      render: (_, __, index) => (searchParams.page - 1) * searchParams.limit + index + 1,
    },
    {
      title: t('name'),
      dataIndex: 'name',
      align: 'center',
    },
    {
      title: t('email'),
      dataIndex: 'email',
      align: 'center',
    },
    {
      title: t('role'),
      dataIndex: 'roleId',
      key: 'role',
      align: 'center',
      render: (roleId, record) => (
        <Select
          disabled={updateRoleLoading}
          key={record?._id}
          style={{ width: '100%' }}
          value={roleId}
          options={roleList}
          fieldNames={{ label: 'description', value: '_id' }}
          onChange={(value) => handleUpdateUserRole(value, record?._id)}
        />
      ),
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
      render: (_, record) => (
        <Popconfirm
          title={t('deletePopconfirmTitle')}
          description={t('deletePopconfirmDescription')}
          onConfirm={() => handleDelete(record?._id)}>
          <Tooltip title={$t('delete')}>
            <Button type='link' danger icon={<DeleteOutlined />} />
          </Tooltip>
        </Popconfirm>
      ),
    },
  ]

  const fetchUserList = useCallback(async () => {
    try {
      startLoading()
      const result = await getUserList(searchParams)
      if (!isMounted.current) return
      setUserList(result.data)
      setTotal(result.meta.total)
    } finally {
      stopLoading()
    }
  }, [searchParams, startLoading, stopLoading])

  const fetchRoleList = useCallback(async () => {
    const result = await getRolesList({ page: 1, limit: 999 })
    if (!isMounted.current) return
    setRoleList(result.data)
  }, [])

  const handleTableChange: TableProps<UserItem>['onChange'] = (pagination, _filters, sorter) => {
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
    fetchUserList()
    fetchRoleList()

    return () => {
      isMounted.current = false
    }
  }, [fetchUserList, fetchRoleList])

  const searchContent = (
    <div>
      <Space>
        <Input
          placeholder={t('namePlaceholder')}
          onChange={(e) => setSearchParams((pre) => ({ ...pre, name: e.target.value }))}
        />
        <Input
          placeholder={t('emailPlaceholder')}
          onChange={(e) => setSearchParams((pre) => ({ ...pre, email: e.target.value }))}
        />
      </Space>
    </div>
  )
  return (
    <PageContainer search={searchContent}>
      <Table<UserItem>
        rowKey={'_id'}
        dataSource={userList}
        columns={columns}
        loading={loading}
        size='middle'
        pagination={{
          total: total,
          current: searchParams.page,
          pageSize: searchParams.limit,
          showTotal: (total) => <ShowTotal total={total} page={searchParams.page} />,
          showPrevNextJumpers: true,
          showQuickJumper: true,
          showSizeChanger: true,
        }}
        onChange={handleTableChange}
      />
    </PageContainer>
  )
}

export default UsersPage
