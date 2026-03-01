import { http } from '#/services/http'
import type { MenuFormValues, MenuResponse, MenuSearchParams } from '#/types/menus'

/** 新增菜单 */
export const postCreateMenu = (data: MenuFormValues) => http.post('/menus', data)

/** 获取菜单列表 */
export const getMenuList = (params?: MenuSearchParams) => http.get<MenuResponse>('/menus', { params })

/** 编辑菜单 */
export const patchMenuList = (data: MenuFormValues, id: string) => http.patch(`/menus/${id}`, data)

/** 删除菜单 */
export const deleteMenu = (id: string) => http.delete(`/menus/${id}`)

/** 修改菜单状态 */
export const patchMenuIsEnabled = (id: string, isEnabled: boolean) => http.patch(`/menus/${id}/status`, { isEnabled })
