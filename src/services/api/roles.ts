import { http } from '#/services/http'
import type { RoleFormValues, QueryRolesParams, RolesResponse } from '#/types'

/** 新增角色 */
export const postCreateRole = (data: RoleFormValues) => http.post('/roles', data)

/** 获取角色列表 */
export const getRolesList = (params: QueryRolesParams) => http.get<RolesResponse>('/roles', { params })

/** 删除角色 */
export const deleteRoleById = (id: string) => http.delete(`/roles/${id}`)

/** 修改角色 */
export const patchRoleById = (data: RoleFormValues, id: string) => http.patch(`/roles/${id}`, data)
