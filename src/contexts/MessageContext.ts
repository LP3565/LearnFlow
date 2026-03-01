import type { MessageInstance } from 'antd/es/message/interface'
import { createContext } from 'react'

export const MessageContext = createContext<{ messageApi: MessageInstance } | undefined>(undefined)
