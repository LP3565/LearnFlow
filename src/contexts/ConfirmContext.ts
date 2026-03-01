import { createContext } from 'react'
import type { HookAPI } from 'antd/es/modal/useModal'

export const ConfirmContext = createContext<{ modal: HookAPI } | undefined>(undefined)
