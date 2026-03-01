import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Empty, Form, Input, Modal, TreeSelect, type FormProps, type TreeSelectProps } from 'antd'
import { getMenuList } from '#/services/api/menus'
import { useLoading } from '#/hooks/useLoading'
import { postCreateRole, patchRoleById } from '#/services/api/roles'
import { useMessage } from '#/hooks/useMessage'

import type { RoleFormValues, RequiredKyes, Role } from '#/types'
import type { Rule } from 'antd/es/form'

interface RoleFormModalProps {
  open: boolean
  editRecord?: Role
  onClose?: () => void
  onSuccess?: () => void
}

type RulesKeys = RequiredKyes<RoleFormValues>

const RoleFormModal = ({ open, editRecord, onClose, onSuccess }: RoleFormModalProps) => {
  const [form] = Form.useForm()
  const [menuList, setMenuList] = useState<TreeSelectProps['treeData']>([])
  const { loading, startLoading, stopLoading } = useLoading()
  const { messageApi } = useMessage()
  const { t } = useTranslation('roles')
  const { t: $t } = useTranslation('common')

  const title = editRecord ? t('editRole') : t('addRole')

  const rules = useMemo<Record<RulesKeys, Rule[]>>(() => {
    return {
      name: [{ required: true, message: t('roleNameRequiredErrorMessage') }],
      description: [{ required: true, message: t('roleDescriptionRequiredErrorMessage') }],
      defaults: [{ required: true, message: t('menuPermissionsRequiredErrorMessage') }],
    }
  }, [t])

  const handleSubmit: FormProps<RoleFormValues>['onFinish'] = async (values) => {
    try {
      startLoading()
      if (editRecord) {
        await patchRoleById(values, editRecord?._id)
        messageApi.success($t('editingSuccessful'))
      } else {
        await postCreateRole(values)
        messageApi.success($t('addedSuccessfully'))
      }

      onClose?.()
      onSuccess?.()
    } finally {
      stopLoading()
    }
  }

  const fetchMenuList = async () => {
    const result = await getMenuList()
    setMenuList(result.data)
  }

  const onFilterTreeNode: TreeSelectProps['filterTreeNode'] = (inputValue, treeNode) => {
    return treeNode.name.indexOf(inputValue) >= 0
  }

  useEffect(() => {
    if (open) {
      fetchMenuList()
      if (editRecord) {
        form.setFieldsValue({
          ...editRecord,
          defaults: editRecord.menus,
        })
      }
    } else {
      form.resetFields()
    }
  }, [open, form, editRecord])

  return (
    <Modal
      open={open}
      title={title}
      modalRender={(dom) => (
        <Form name='role_modal_form' form={form} layout='vertical' onFinish={handleSubmit}>
          {dom}
        </Form>
      )}
      confirmLoading={loading}
      okButtonProps={{ htmlType: 'submit' }}
      okText={$t('submit')}
      onCancel={onClose}>
      <Form.Item label={t('roleName')} name='name' rules={rules.name}>
        <Input placeholder={t('roleNamePlaceholder')} />
      </Form.Item>
      <Form.Item label={t('roleDescription')} name='description' rules={rules.description}>
        <Input placeholder={t('roleDescriptionPlaceholder')} />
      </Form.Item>
      <Form.Item label={t('menuPermissions')} name='defaults' rules={rules.defaults}>
        <TreeSelect
          treeData={menuList}
          multiple
          allowClear
          style={{ width: '100%' }}
          styles={{ popup: { root: { maxHeight: 260, overflow: 'auto' } } }}
          treeCheckable
          placeholder={t('menuPermissionsPlaceholder')}
          showCheckedStrategy={TreeSelect.SHOW_CHILD}
          fieldNames={{ label: 'name', value: '_id' }}
          notFoundContent={<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />}
          treeLine
          filterTreeNode={onFilterTreeNode}
          treeDefaultExpandAll
        />
      </Form.Item>
    </Modal>
  )
}

export default RoleFormModal
