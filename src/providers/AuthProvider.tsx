import React from 'react'
import { useAppSelector, useAppDispatch } from '#/app/hooks'
import { selectUserInfo, selectIsAuth, login, logout } from '#/store/modules/authSlice'
import { AuthContext } from '#/contexts/AuthContext'
import type { LoginFormValues } from '#/types'

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch()
  const isAuth = useAppSelector(selectIsAuth)
  const user = useAppSelector(selectUserInfo)

  const onLogin = (values: LoginFormValues) => {
    return dispatch(login(values)).unwrap()
  }

  const onLogout = () => {
    dispatch(logout())
  }

  return (
    <AuthContext.Provider value={{ user: user, isAuth, login: onLogin, logout: onLogout }}>
      {children}
    </AuthContext.Provider>
  )
}
