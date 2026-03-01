import { useState } from 'react'
import { Menu } from '#/types'

export const useMenuModal = () => {
  const [open, setOpen] = useState(false)
  const [editRecord, setEditRecord] = useState<Menu | undefined>(undefined)

  const openModal = (record?: Menu) => {
    setOpen(true)
    setEditRecord(record)
  }

  const closeModal = () => {
    setOpen(false)
    setEditRecord(undefined)
  }

  return {
    open,
    editRecord,
    openModal,
    closeModal,
  }
}
