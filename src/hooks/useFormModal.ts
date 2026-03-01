import { useState } from 'react'

export const useFormModal = <T = undefined>() => {
  const [open, setOpen] = useState(false)
  const [editRecord, setEditRecord] = useState<T | undefined>(undefined)

  const openModal = (record?: T) => {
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
