import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { persistReducer, persistStore } from 'redux-persist'

import storage from 'redux-persist/lib/storage'
import authReducer from './modules/authSlice'
import appReducer from './modules/appSlice'
import { listenerMiddleware } from '#/app/listenerMiddleware'

const persistConfig = {
  // 存储的key
  key: 'root',
  // 使用本地存储
  storage,
  // 只缓存哪些 reducer
  whitelist: ['auth', 'app'],
}

const rootReducer = combineReducers({
  auth: authReducer,
  app: appReducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // 忽略 redux-persist 的动作类型
        ignoredActions: ['persist/PERSIST'],
      },
    }).prepend(listenerMiddleware.middleware),
})

export const persistor = persistStore(store)

export type AppStore = typeof store
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
