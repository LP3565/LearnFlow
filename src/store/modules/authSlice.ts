import { createSlice, PayloadAction, createEntityAdapter, createSelector, type EntityState } from '@reduxjs/toolkit'
import { createAppAsyncThunk } from '#/app/withTypes'
import { getUserInfoById, postLogin, postLogout } from '#/services/api/auth'
import type { RootState } from '../index'
import type { LoginFormValues, UserInfoResponse, Menu, User } from '#/types'
import type { AppStartListening } from '#/app/listenerMiddleware'
import { menusTransformTree } from '#/utils/transform'

export interface AuthState extends EntityState<Menu, string> {
  token?: string
  user?: User
  role?: UserInfoResponse['role']
}

export const login = createAppAsyncThunk('auth/login', async (values: LoginFormValues) => {
  const data = await postLogin(values)
  return data
})

export const logout = createAppAsyncThunk('auth/logout', async () => {
  const data = await postLogout()
  return data
})

export const fetchUserInfo = createAppAsyncThunk('auth/fetchUserInfo', async () => {
  const data = await getUserInfoById()
  return data.data
})

// 使用 selectId 来指定使用 _id 作为唯一标识符，不修改原数据类型
const authAdapter = createEntityAdapter<Menu, string>({
  selectId: (menu: Menu) => menu.path || menu._id,
})

const initialState: AuthState = authAdapter.getInitialState({
  token: undefined,
  user: undefined,
  role: undefined,
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, { payload }) => {
      const { token, user } = payload
      state.token = token
      state.user = user
    })

    builder.addCase(fetchUserInfo.fulfilled, (state, { payload }) => {
      const { user, role, menus } = payload
      authAdapter.setAll(state, menus)
      state.user = user
      state.role = role
    })
    builder.addCase(fetchUserInfo.rejected, () => {
      return initialState
    })
    builder.addCase(logout.fulfilled, () => {
      return initialState
    })
  },
})

export const { setToken } = authSlice.actions

export const selectUserInfo = (state: RootState) => state.auth.user
export const selectToken = (state: RootState) => state.auth.token
export const selectAuth = (state: RootState) => state.auth
export const selectIsAuth = (state: RootState) => !!selectToken(state)
export const { selectAll: selectAllMenu, selectById: selectMenuById } = authAdapter.getSelectors(
  (state: RootState) => state.auth,
)
export const selectMenuByPath = (state: RootState, path: string) => {
  return state.auth.entities[path]
}
export const selectIsEnabledMenus = (state: RootState) => {
  const allMenus = selectAllMenu(state)
  return allMenus.filter((item) => item.isEnabled)
}
export const selectRouterTreeMenus = createSelector([selectAllMenu], (menus) => menusTransformTree(menus, 'ROUTER'))
export const selectTreeMenus = createSelector([selectAllMenu], (menus) => menusTransformTree(menus, 'MENU'))
export const selectParentKeysByPath = (state: RootState, path: string) => {
  const { entities } = state.auth
  const parents: string[] = []

  let current: string | null = entities[path].parent
  while (current) {
    parents.push(current)
    const parent: string | null = entities[current]?.parent ?? null
    current = parent
  }

  return parents
}
export const selectParentsByPath = (state: RootState, path: string) => {
  const { entities } = state.auth
  const parents: Menu[] = []

  let current: Menu | null = entities[path]
  while (current) {
    parents.push(current)
    const parent: Menu | null = current.parent ? entities[current.parent] : null
    current = parent
  }

  return parents.reverse()
}

export const addLoginListener = (starApptListening: AppStartListening) => {
  starApptListening({
    actionCreator: login.fulfilled,
    effect: async (_, listenerApi) => {
      listenerApi.dispatch(fetchUserInfo())
    },
  })
}

export default authSlice.reducer
