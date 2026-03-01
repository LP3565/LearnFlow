import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Modal,
  Form,
  Input,
  Select,
  TreeSelect,
  Col,
  Row,
  InputNumber,
  Radio,
  type FormProps,
  type TreeSelectProps,
  Empty,
} from 'antd'
import { useLoading } from '#/hooks/useLoading'
import { useMessage } from '#/hooks/useMessage'
import { postCreateMenu, getMenuList, patchMenuList } from '#/services/api/menus'

import type { MenuFormValues, RequiredKyes, Menu } from '#/types'
import type { Rule } from 'antd/es/form'

interface MenuFormModalProps {
  open: boolean
  editRecord?: Menu
  onClose?: () => void
  onSuccess?: () => void
}

type RulesKeys = RequiredKyes<MenuFormValues>

const MenuFormModal = ({ open, editRecord, onClose, onSuccess }: MenuFormModalProps) => {
  const [form] = Form.useForm()
  const { loading, startLoading, stopLoading } = useLoading(false)
  const { messageApi } = useMessage()
  const [menuList, setMenuList] = useState<TreeSelectProps['treeData']>([])
  const { t } = useTranslation('menus')
  const { t: $t } = useTranslation('common')

  const title = editRecord ? t('editMenu') : t('addMenu')

  const menuType = Form.useWatch('type', form)

  const rules = useMemo<Record<RulesKeys, Rule[]>>(
    () => ({
      parent: [{ required: true, message: t('parentMenuRequiredErrorMessage') }],
      type: [{ required: true, message: t('menuTypeRequiredErrorMessage') }],
      name: [{ required: true, message: t('menuNameRequiredErrorMessage') }],
      path: [{ required: true, message: t('menuPathRequiredErrorMessage') }],
      component: [{ required: true, message: t('menuComponentRequiredErrorMessage') }],
      buttonKey: [{ required: true, message: t('menuKeyRequiredErrorMessage') }],
    }),
    [t],
  )

  const fetchMenuList = async () => {
    const result = await getMenuList()
    setMenuList([{ name: 'Top menu', _id: '0', children: result.data }])
  }

  const handleSubmit: FormProps<MenuFormValues>['onFinish'] = async (values) => {
    try {
      startLoading()
      if (editRecord) {
        await patchMenuList(values, editRecord._id)
        messageApi.success($t('editingSuccessful'))
      } else {
        await postCreateMenu(values)
        messageApi.success($t('addedSuccessfully'))
      }

      onSuccess?.()
      onClose?.()
    } finally {
      stopLoading()
    }
  }

  const handleTypeChange = () => {
    form.resetFields(['path', 'component', 'buttonKey'])
  }

  const onFilterTreeNode: TreeSelectProps['filterTreeNode'] = (inputValue, treeNode) => {
    return treeNode.name.indexOf(inputValue) >= 0
  }

  useEffect(() => {
    if (open) {
      fetchMenuList()
      if (editRecord) {
        const values = Object.assign({}, editRecord)
        values.parent = values.parent === null ? '0' : values.parent
        form.setFieldsValue(values)
      }
    } else {
      form.resetFields()
    }
  }, [open, form, editRecord])

  return (
    <Modal
      open={open}
      centered
      title={title}
      width={'60%'}
      modalRender={(dom) => (
        <Form
          name='menu_form'
          form={form}
          initialValues={{ sortOrder: 0, isVisible: true, showInMenuBar: true, isEnabled: true }}
          layout='vertical'
          onFinish={handleSubmit}>
          {dom}
        </Form>
      )}
      okText={$t('submit')}
      cancelText={$t('cancel')}
      confirmLoading={loading}
      okButtonProps={{ htmlType: 'submit' }}
      onCancel={onClose}>
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item name='parent' label={t('parentMenuFormLabel')} rules={rules.parent}>
            <TreeSelect
              style={{ width: '100%' }}
              styles={{ popup: { root: { maxHeight: 400, overflow: 'auto' } } }}
              showSearch
              treeData={menuList}
              allowClear
              placeholder={t('parentMenuPlaceholder')}
              fieldNames={{ label: 'name', value: '_id' }}
              notFoundContent={<Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />}
              treeLine
              treeDefaultExpandAll
              filterTreeNode={onFilterTreeNode}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name='type' label={t('menuType')} rules={rules.type}>
            <Select
              options={[
                { label: t('catalog'), value: 0 },
                { label: t('menu'), value: 1 },
                { label: t('button'), value: 2 },
              ]}
              placeholder={t('menuTypePlaceholder')}
              allowClear
              onChange={handleTypeChange}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name='name' label={t('menuName')} rules={rules.name}>
            <Input placeholder={t('menuNamePlaceholder')} />
          </Form.Item>
        </Col>
        {menuType === 1 && (
          <>
            <Col span={12}>
              <Form.Item name='path' label={t('menuPath')} rules={rules.path}>
                <Input placeholder={t('menuPathPlaceholder')} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name='component' label={t('menuComponent')} rules={rules.component}>
                <Input placeholder={t('menuComponentPlaceholder')} />
              </Form.Item>
            </Col>
          </>
        )}
        {menuType === 2 && (
          <Col span={12}>
            <Form.Item name='buttonKey' label={t('menuKey')} rules={rules.buttonKey}>
              <Input placeholder={t('menuKeyPlaceholder')} />
            </Form.Item>
          </Col>
        )}
        <Col span={12}>
          <Form.Item name='description' label={t('menuDescription')}>
            <Input placeholder={t('menuDescriptionPlaceholder')} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name='sortOrder' label={t('sort')}>
            <InputNumber placeholder={t('sortPlaceholder')} style={{ width: '100%' }} min={0} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name='icon' label={t('icon')}>
            <Input placeholder={t('iconPlaceholder')} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name='isVisible' label={t('isInMenu')}>
            <Radio.Group
              options={[
                { label: $t('yes'), value: true },
                { label: $t('no'), value: false },
              ]}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name='isEnabled' label={t('isEnable')}>
            <Radio.Group
              options={[
                { label: $t('yes'), value: true },
                { label: $t('no'), value: false },
              ]}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name='showInMenuBar' label={t('isShowMenuBar')}>
            <Radio.Group
              options={[
                { label: $t('yes'), value: true },
                { label: $t('no'), value: false },
              ]}
            />
          </Form.Item>
        </Col>
      </Row>
    </Modal>
  )
}

export default MenuFormModal
