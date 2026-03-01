import type { IconName } from 'lucide-react/dynamic'

export interface MenuFormValues {
  name: string
  path: string
  type: 0 | 1 | 2
  component: string
  parent: string
  buttonKey: string
  description?: string
  icon?: string
  sortOrder?: number
  isVisible?: boolean
  showInMenuBar?: boolean
  isEnabled?: boolean
}

export interface MenuSearchParams {
  name: string
}

export interface MenuResponse {
  data: Menu[]
}

export interface Menu {
  _id: string
  name: string
  path?: string
  icon?: IconName
  component?: string
  buttonKey?: string
  description?: string
  isVisible: boolean
  showInMenuBar: boolean
  isEnabled: boolean
  parent: string | null
  sortOrder: number
  type: number
  createdAt: string
  updatedAt: string
  children?: Menu[]
  __v: number
}
