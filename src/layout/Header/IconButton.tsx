import React from 'react'
import { Button, Tooltip } from 'antd'

interface IconButtonProps {
  title: string
  children: React.ReactNode
  onClick?: () => void
}

export const IconButton = React.memo(({ title, children, onClick }: IconButtonProps) => {
  return (
    <Tooltip title={title} arrow={false}>
      <Button type='text' size='small' onClick={onClick}>
        {children}
      </Button>
    </Tooltip>
  )
})
