import { SearchOutlined } from '@ant-design/icons'
import GlobalSearchModal from './GlobalSearchModal'
import { useFormModal } from '#/hooks/useFormModal'

export const NavigationSearch = () => {
  const { open, closeModal, openModal } = useFormModal()

  return (
    <>
      <GlobalSearchModal open={open} onClose={closeModal} />

      <button
        className='flex items-center justify-between w-48 bg-muted px-2 py-1 rounded-sm outline-none cursor-pointer'
        onClick={() => openModal()}>
        <div className='flex items-center gap-2 text-sm text-muted-foreground'>
          <SearchOutlined />
          <span>搜索</span>
        </div>
        <div className='flex items-center gap-2'>
          <kbd className='bg-muted text-xs text-muted-foreground p-1'>⌘</kbd>
          <kbd className='bg-muted text-xs text-muted-foreground p-1'>K</kbd>
        </div>
      </button>
    </>
  )
}
