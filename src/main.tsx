import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { store, persistor } from '#/store'
import './i18n'
import './index.css'

import RouterWithStore from './router'
import PageLoading from '#/components/PageLoading'
import { PersistGate } from 'redux-persist/integration/react'
import { Provider } from 'react-redux'
import { AuthProvider } from '#/providers/AuthProvider'
import { MessageProvider } from '#/providers/MessageProvider'
import { ConfirmProvider } from '#/providers/ConfirmProvider'
import { ThemeProvider } from '#/providers/ThemeProvider'

import './i18nSync'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <AuthProvider>
            <MessageProvider>
              <ConfirmProvider>
                <Suspense
                  fallback={
                    <div className='w-screen h-screen bg-background'>
                      <PageLoading />
                    </div>
                  }>
                  <RouterWithStore />
                </Suspense>
              </ConfirmProvider>
            </MessageProvider>
          </AuthProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  </React.StrictMode>,
)
