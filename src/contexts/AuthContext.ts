import { createContext } from 'react'

import type { User, LoginFormValues, LoginResponse } from '#/types'

interface AuthContextType {
  user: User | undefined
  isAuth: boolean
  login: (values: LoginFormValues) => Promise<LoginResponse>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)
