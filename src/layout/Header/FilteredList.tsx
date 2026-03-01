import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRightOutlined, RightOutlined } from '@ant-design/icons'
import type { FilteredMenu, FilteredMenuItem } from './GlobalSearchModal'
import { cn } from '#/utils/cn'
import { Empty } from 'antd'

const FilteredItem = ({
  item,
  activeId,
  onClick,
}: {
  item: FilteredMenuItem
  activeId: string
  onClick: (item: FilteredMenuItem) => void
}) => {
  return (
    <li
      className={cn('flex items-center p-2 gap-2 cursor-pointer rounded-sm', activeId === item.id && 'bg-primary/10')}
      data-uid={item.id}
      onClick={() => onClick(item)}>
      <ArrowRightOutlined style={{ color: 'var(--muted-foreground)' }} />
      <div className='flex items-center gap-2'>
        {item.labels.map((label, i) => (
          <div key={i} className='flex items-center gap-2'>
            <span>{label}</span>
            {i < item.labels.length - 1 && <RightOutlined style={{ color: 'var(--muted-foreground)' }} />}
          </div>
        ))}
      </div>
    </li>
  )
}

const FilteredList = ({ items, onClick }: { items: FilteredMenu[]; onClick: () => void }) => {
  const navigate = useNavigate()
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const firstChild = items[0]?.children?.[0].id
    firstChild && setActiveId(firstChild)
  }, [items])

  const handleGoTo = (item: FilteredMenuItem) => {
    navigate(item.path)
    onClick()
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = e.target as HTMLLIElement
    const uid = node.getAttribute('data-uid')
    if (!uid) return
    setActiveId(uid)
  }

  return (
    <div
      className='flex justify-center items-center flex-col w-full h-80 overflow-hidden'
      onMouseOver={handleMouseLeave}>
      {items.length ? (
        <div className='w-full h-full p-2 overflow-y-auto'>
          {items.map((item) => (
            <div key={item.id} className='w-full'>
              <h2 className='text-xs text-muted-foreground p-1 mb-1'>{item.label}</h2>
              <ul>
                {item.children?.map((child) => (
                  <FilteredItem key={child.id} item={child} activeId={activeId} onClick={handleGoTo} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      )}
    </div>
  )
}

export default FilteredList
