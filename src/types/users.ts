import type { Key } from 'react'

export interface QueryUsersParams {
  page: number
  limit: number
  name?: string
  email?: string
  sortField?: Key | readonly Key[]
  sortOrder?: 'descend' | 'ascend' | null
}

export interface UsersResponse {
  data: UserItem[]
  meta: {
    page: number
    limit: number
    total: number
  }
}

export interface UserItem {
  _id: string
  name: string
  email: string
  role: string
  roleId?: string
  favorites: string[]
  createdAt: string
  updatedAt: string
  __v: number
  lastLoginAt: string
}
