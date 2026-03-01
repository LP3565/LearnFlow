import { Modal } from 'antd'
import { ConfirmContext } from '#/contexts/ConfirmContext'

export const ConfirmProvider = ({ children }: { children: React.ReactNode }) => {
  const [modal, contextHolder] = Modal.useModal()

  return (
    <ConfirmContext.Provider value={{ modal }}>
      {contextHolder}
      {children}
    </ConfirmContext.Provider>
  )
}
