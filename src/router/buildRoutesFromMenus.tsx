import { Suspense } from 'react'
import type { Menu } from '#/types'
import type { RouteObject } from 'react-router-dom'
import { resolveLazyView } from './viewLoader'
import PageLoading from '#/components/PageLoading'

/**
 * 将菜单树转换为路由配置
 * @param menus 菜单树数组
 * @returns RouteObject[] 路由配置数组
 */
export const buildRoutesFromMenus = (menus: Menu[]): RouteObject[] =>
  menus
    .filter((menu) => menu.path)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((menu) => {
      const LazyComponent = menu.component ? resolveLazyView(menu.component) : null
      const element = LazyComponent ? (
        <Suspense fallback={<PageLoading />}>
          <LazyComponent />
        </Suspense>
      ) : (
        <div>404</div>
      )

      // 将绝对路径转换为相对路径（去掉前导 /）
      // 例如：/dashboard -> dashboard, /menus -> menus
      const relativePath = menu.path!.startsWith('/') ? menu.path!.slice(1) : menu.path!

      return {
        path: relativePath,
        element,
        handle: { menuId: menu._id, title: menu.name },
        children: menu.children && menu.children.length ? buildRoutesFromMenus(menu.children) : undefined,
      }
    })
