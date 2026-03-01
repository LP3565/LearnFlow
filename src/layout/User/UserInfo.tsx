import { useAppSelector } from '#/app/hooks'
import { useAuth } from '#/hooks/useAuth'
import { selectCollapsed } from '#/store/modules/appSlice'

import { Avatar } from 'antd'

export const UserInfo = ({ isVisible }: { isVisible?: boolean }) => {
  const { user } = useAuth()
  const collapsed = useAppSelector(selectCollapsed)
  const showDetails = !isVisible || (!collapsed && isVisible)

  return (
    <div className='flex items-center justify-center p-2 visible'>
      <Avatar shape='square' src={'https://ui.shadcn.com/avatars/shadcn.jpg'} />

      {showDetails && (
        <div className='pl-2 flex-1 overflow-hidden'>
          <p className='w-full text-sm text-ellipsis whitespace-nowrap overflow-hidden'>{user?.name}</p>
          <p className='w-full text-xs text-ellipsis whitespace-nowrap overflow-hidden'>{user?.email}</p>
        </div>
      )}
    </div>
  )
}
