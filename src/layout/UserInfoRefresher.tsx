import { useLocation } from 'react-router-dom'
import { useAppDispatch } from '#/app/hooks'
import { useEffect } from 'react'
import { fetchUserInfo } from '#/store/modules/authSlice'

const UserInfoRefresher = () => {
  const dispatch = useAppDispatch()
  const location = useLocation()

  useEffect(() => {
    if (location.pathname !== '/login') {
      dispatch(fetchUserInfo())
    }
  }, [dispatch, location.pathname])

  return null
}

export default UserInfoRefresher
