import type { Key } from 'react'
import type { ResponseMeta } from './global'

export interface RoleFormValues {
  name: string
  description: string
  defaults: string[]
}

export interface QueryRolesParams {
  page: number
  limit: number
  name?: string
  sortField?: Key | readonly Key[]
  sortOrder?: 'descend' | 'ascend' | null
}

export interface RolesResponse {
  data: Role[]
  meta: ResponseMeta
}

export interface Role {
  _id: string
  name: string
  description: string
  menus: string[]
  default: boolean
  createdAt: string
  updatedAt: string
  __v: number
}
