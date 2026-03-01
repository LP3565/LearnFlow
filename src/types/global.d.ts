export type RequiredKyes<T> = {
  [K in keyof T]-?: undefined extends T[K] ? never : K
}[keyof T]

export type PickRequired<T> = Pick<T, RequiredKyes<T>>

export interface ResponseMeta {
  page: number
  limit: number
  total: number
}
