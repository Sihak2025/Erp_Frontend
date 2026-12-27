import { Navigate, Outlet } from 'react-router'

function ProtectRoute() {
  const token = localStorage.getItem('token')

  if (token) {
    return <Outlet />
  }
  return <Navigate to='/login' replace />
}

export default ProtectRoute