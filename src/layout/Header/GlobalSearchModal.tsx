import { Input, Modal } from 'antd'
import { CloseOutlined, SearchOutlined } from '@ant-design/icons'
import { useAppSelector } from '#/app/hooks'
import { selectTreeMenus } from '#/store/modules/authSlice'
import { useMemo, useState, startTransition } from 'react'
import type { Menu } from '#/types'
import FilteredList from './FilteredList'

interface GlobalSearchModalProps {
  open: boolean
  onClose: () => void
}

export interface FilteredMenu {
  id: string
  label: string
  children?: FilteredMenuItem[]
}

export interface FilteredMenuItem {
  id: string
  path: string
  labels: string[]
}

const GlobalSearchModal = ({ open, onClose }: GlobalSearchModalProps) => {
  const menus = useAppSelector(selectTreeMenus)
  const [searchValue, setSearchValue] = useState('')

  const filteredMenus = useMemo(() => {
    const transformTree = (items: Menu[]): FilteredMenu[] => {
      const result: FilteredMenu[] = []

      for (const rootNode of items) {
        const leafNodes: FilteredMenuItem[] = []
        const stack: Array<{ node: Menu; parentLables: string[]; isRoot: boolean }> = [
          {
            node: rootNode,
            parentLables: [],
            isRoot: true,
          },
        ]

        while (stack.length > 0) {
          const { node, parentLables, isRoot } = stack.pop()!

          if (node.path) {
            const labels = isRoot ? [node.name] : [...parentLables, node.name]
            leafNodes.push({
              id: node._id,
              path: node.path,
              labels,
            })
          }

          if (node.children && node.children.length > 0) {
            const currentLabels = isRoot ? [] : [...parentLables, node.name]

            for (let i = node.children.length - 1; i >= 0; i--) {
              stack.push({
                node: node.children[i],
                parentLables: currentLabels,
                isRoot: false,
              })
            }
          }
        }

        if (leafNodes.length > 0) {
          result.push({
            id: rootNode._id,
            label: rootNode.name,
            children: leafNodes,
          })
        }
      }

      return result
    }

    const data = transformTree(menus)

    return data.filter((item) => {
      const childs = item.children?.filter((child) =>
        child.labels.some((e) => e.toLowerCase().includes(searchValue.toLowerCase())),
      )
      item.children = childs || []
      return item.children?.length > 0
    })
  }, [menus, searchValue])

  const handleClose = () => {
    onClose()
    setSearchValue('')
  }

  return (
    <Modal
      open={open}
      styles={{ content: { padding: 0 } }}
      centered
      destroyOnHidden
      onCancel={handleClose}
      footer={null}
      closeIcon={null}>
      <div className='w-full px-1 py-2 border-b border-b-sidebar-border'>
        <Input
          value={searchValue}
          prefix={<SearchOutlined className='pr-1' style={{ color: 'var(--muted-foreground)' }} />}
          suffix={
            <CloseOutlined
              className='cursor-pointer'
              style={{ color: 'var(--muted-foreground)' }}
              onClick={handleClose}
            />
          }
          variant={'borderless'}
          placeholder='请输入菜单名称搜索'
          onChange={(e) =>
            startTransition(() => {
              setSearchValue(e.target.value)
            })
          }
        />
      </div>

      <FilteredList items={filteredMenus} onClick={onClose} />
    </Modal>
  )
}

export default GlobalSearchModal
