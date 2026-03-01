import type { Menu } from './menus'
import type { Role } from './roles'

export interface User {
  name: string
  email: string
  role: string
  favorites: string[]
  createdAt: string
  updatedAt: string
  lastLoginAt: string
  roleId: string
  id: string
}

export interface UserPreferences {
  focusAreas: string[]
  dailyHourGoal: number
}

export interface LoginFormValues {
  email: string
  password: string
  rememberMe?: boolean
}

export interface LoginResponse {
  token: string
  user: User
  expiresIn: number
}

export interface RegisterFormValues {
  name: string
  email: string
  password: string
  role?: string
  confirmPassword?: string
}

export interface RegisterResponse {
  token: string
  user: Omit<User, 'preferences'>
  expiresIn: number
}

export interface UserInfoResponse {
  user: User
  role: Pick<Role, '_id' | 'name' | 'description'>
  menus: Menu[]
}
