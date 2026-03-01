import { useState, useCallback } from 'react'

export const useLoading = (initialState = false) => {
  const [loading, setLoading] = useState(initialState)

  const toggle = useCallback(() => {
    setLoading((preLoading) => !preLoading)
  }, [])

  const startLoading = useCallback(() => {
    setLoading(true)
  }, [])

  const stopLoading = useCallback(() => {
    setLoading(false)
  }, [])

  return { loading, setLoading, toggle, startLoading, stopLoading }
}
