import { http } from '#/services/http'
import { LoginFormValues, LoginResponse, RegisterFormValues, RegisterResponse, type UserInfoResponse } from '#/types'

const prefix = '/auth'

export const postLogin = (data: LoginFormValues) => http.post<LoginResponse>(prefix + '/login', data)

export const postRegister = (data: RegisterFormValues) => http.post<RegisterResponse>(prefix + '/register', data)

export const postLogout = () => http.post(prefix + '/logout')

export const getUserInfoById = () => http.get<{ data: UserInfoResponse }>(`/users/detail`)
