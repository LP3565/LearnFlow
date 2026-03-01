import { useAppSelector } from '#/app/hooks'
import { selectMenuByPath } from '#/store/modules/authSlice'
import { useLocation } from 'react-router-dom'

interface PageContainerProps {
  title?: string
  description?: string
  extra?: React.ReactNode
  search?: React.ReactNode
  children: React.ReactNode
}

export const PageContainer = ({ extra, title, search, children, description }: PageContainerProps) => {
  const location = useLocation()
  const currentMenu = useAppSelector((state) => selectMenuByPath(state, location.pathname))

  return (
    <div className='flex flex-col h-full gap-4 overflow-x-hidden'>
      <div className='flex justify-between items-end'>
        <div>
          <p className='text-2xl font-bold tracking-tight '>{title || currentMenu.name}</p>
          <p className='text-muted-foreground'>{description || currentMenu.description}</p>
        </div>

        {extra}
      </div>

      {search}

      {children}
    </div>
  )
}
