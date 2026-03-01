import React, { lazy } from 'react'

// 可选：给懒加载加个最小延迟，体验更明显（开发用）
// const lazyWithDelay = (importFunc: () => Promise<any>) => {
//   return lazy(() =>
//     importFunc().then((module) => {
//       return new Promise((resolve) => {
//         setTimeout(() => resolve(module), 3000) // 模拟慢网络
//       })
//     }),
//   )
// }

const viewModules = import.meta.glob('../pages/**/**.tsx')

export const resolveLazyView = (componentPath: string) => {
  const key = `../pages${componentPath}`
  const importer = viewModules[key] as () => Promise<{ default: React.ComponentType<any> }>
  if (!importer) {
    console.warn('[viewLoader] unknown page path from api:', componentPath)
    return null
  }
  return lazy(importer)
}
