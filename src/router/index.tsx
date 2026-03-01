import { lazy, useMemo } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import ProtectedRoute from './ProtectedRoute'
import RootError from '#/components/RootError'
import { buildRoutesFromMenus } from './buildRoutesFromMenus'
import { useAppSelector } from '#/app/hooks'
import { selectRouterTreeMenus } from '#/store/modules/authSlice'

const LoginPage = lazy(() => import('#/pages/auth'))
const NotFoundPage = lazy(() => import('#/pages/not-found'))
const AppLayout = lazy(() => import('#/layout'))

const RouterWithStore = () => {
  const tree = useAppSelector(selectRouterTreeMenus)

  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          errorElement: <RootError />,
          children: [
            {
              path: '/login',
              element: <LoginPage />,
            },
            {
              element: <ProtectedRoute />,
              children: [
                {
                  path: '/',
                  element: <AppLayout />,
                  children: buildRoutesFromMenus(tree),
                },
                {
                  path: '*',
                  element: <NotFoundPage />,
                },
              ],
            },
          ],
        },
      ]),
    [tree],
  )

  return <RouterProvider router={router} />
}

export default RouterWithStore
