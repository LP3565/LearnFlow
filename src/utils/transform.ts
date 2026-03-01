import type { Menu } from '#/types'

export const menusTransformTree = (menus: Menu[], type: 'ROUTER' | 'MENU') => {
  const list = menus.filter((menu) =>
    type === 'ROUTER'
      ? menu.isEnabled && menu.parent !== null && menu.path
      : menu.showInMenuBar && menu.isVisible && menu.isEnabled && menu.type !== 2,
  )

  // 创建节点 Map，每个节点都有 children 数组
  const nodes = new Map<string, Menu & { children: Menu[] }>(list.map((menu) => [menu._id, { ...menu, children: [] }]))
  const routes: Menu[] = []

  list.forEach((menu) => {
    const currentNode = nodes.get(menu._id)!

    if (menu.parent) {
      const parent = nodes.get(menu.parent)
      if (parent) {
        // 将 Map 中的节点（带 children）推入父节点的 children
        parent.children.push(currentNode)
      } else {
        // 如果父节点不在过滤后的列表中，则作为根节点
        routes.push(currentNode)
      }
    } else {
      // 没有父节点，直接作为根节点
      routes.push(currentNode)
    }
  })

  const sortRecursive = (items: Menu[]) => {
    items.sort((a, b) => a.sortOrder - b.sortOrder)
    items.forEach((child) => child?.children && sortRecursive(child.children))
  }

  sortRecursive(routes)

  return routes
}
