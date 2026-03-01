import { http } from '#/services/http'
import type { QueryUsersParams, UsersResponse } from '#/types'

/** 获取用户列表 */
export const getUserList = (params: QueryUsersParams) => http.get<UsersResponse>('/users', { params })

/** 修改角色 */
export const patchUserRoleById = (roleId: string, id: string) => http.patch(`/users/${id}/role`, { roleId })

/** 删除用户 */
export const deleteUserById = (id: string) => http.delete(`/users/${id}`)
