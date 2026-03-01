/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { type AxiosError } from 'axios'
import { message } from 'antd'
import { store } from '#/store'
import { selectToken, setToken, logout } from '#/store/modules/authSlice'
import type { CreateAxiosDefaults, AxiosInstance, AxiosRequestConfig } from 'axios'

class HttpClient {
  private axiosInstance: AxiosInstance
  private isRefreshing: boolean = false
  private pendingQueue: Array<{
    resolve: (value: string) => void
    reject: (error: any) => void
  }> = []

  constructor(options: CreateAxiosDefaults) {
    this.axiosInstance = axios.create(options)
    this.setupInterceptors()
  }

  private setupInterceptors() {
    this.requestInterceptors()
    this.responseInterceptors()
  }

  private requestInterceptors() {
    this.axiosInstance.interceptors.request.use((config) => {
      const token = selectToken(store.getState())

      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`
      }

      return config
    })
  }

  private responseInterceptors() {
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const mappedError = this.mapApiError(error)

        if (mappedError.status === 401 && !error.config!.__retry) {
          return this.handleTokenRefresh(error)
        }

        message.error(mappedError.message)

        return Promise.reject(mappedError)
      },
    )
  }

  private mapApiError(axiosError: AxiosError) {
    const status = axiosError.response?.status ?? 0
    const payload = (axiosError.response?.data as any)?.error || axiosError.response?.data

    return {
      status,
      code: payload?.code ?? 'UNKNOWN_ERROR',
      message: payload?.message ?? axiosError.message,
    }
  }

  private async handleTokenRefresh({ config }: AxiosError) {
    if (!config) {
      return Promise.reject(new Error('Request config is missing'))
    }

    if (this.isRefreshing) {
      return new Promise<string>((resolve, reject) => {
        this.pendingQueue.push({ resolve, reject })
      }).then((token) => {
        config.headers.Authorization = `Bearer ${token}`
        return this.axiosInstance(config)
      })
    }

    this.isRefreshing = true
    config.__retry = true

    try {
      const { data } = await axios.post<{ token: string }>(
        'http://localhost:4000/api/auth/refresh',
        {},
        { withCredentials: true },
      )
      store.dispatch(setToken(data.token))
      this.processQueue(null, data.token)
      config.headers.Authorization = `Bearer ${data.token}`
      return this.axiosInstance(config)
    } catch (refreshError) {
      this.processQueue(refreshError, null)
      store.dispatch(logout())
      window.location.href = '/login'
      return Promise.reject(refreshError)
    } finally {
      this.isRefreshing = false
    }
  }

  private processQueue(error: any | null, token: string | null) {
    this.pendingQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error)
      } else if (token) {
        resolve(token)
      }
    })

    this.pendingQueue = []
  }

  public async request<T = any>(config: AxiosRequestConfig): Promise<T> {
    try {
      const { data } = await this.axiosInstance.request(config)
      return Promise.resolve(data)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  public async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const { data } = await this.axiosInstance.get<T>(url, config)
      return Promise.resolve(data)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  public async post<T = any, D = any>(url: string, data?: D, config?: AxiosRequestConfig<D>): Promise<T> {
    try {
      const { data: responseData } = await this.axiosInstance.post<T>(url, data, config)
      return Promise.resolve(responseData)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  public async put<T = any, D = any>(url: string, data?: D, config?: AxiosRequestConfig<D>): Promise<T> {
    try {
      const { data: responseData } = await this.axiosInstance.put<T>(url, data, config)
      return Promise.resolve(responseData)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  public async patch<T = any, D = any>(url: string, data?: D, config?: AxiosRequestConfig<D>): Promise<T> {
    try {
      const { data: responseData } = await this.axiosInstance.patch<T>(url, data, config)
      return Promise.resolve(responseData)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  public async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const { data } = await this.axiosInstance.delete<T>(url, config)
      return Promise.resolve(data)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  public async head<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const { data } = await this.axiosInstance.head<T>(url, config)
      return Promise.resolve(data)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  public async options<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const { data } = await this.axiosInstance.options<T>(url, config)
      return Promise.resolve(data)
    } catch (error) {
      return Promise.reject(error)
    }
  }
}

export const http = new HttpClient({
  baseURL: '/api',
  timeout: 30 * 1000,
  withCredentials: true, // 确保所有请求都发送cookie
})

export default HttpClient
