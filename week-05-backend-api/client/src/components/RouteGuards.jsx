import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

/** Pages that need an account. Remembers the page so sign-in can return to it. */
export function SignedInOnly() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: pathname }} />
}

/** Sign in and Register. Someone who is signed in goes on to the app. */
export function SignedOutOnly() {
  const { user } = useAuth()
  const { state } = useLocation()
  return user ? <Navigate to={state?.from ?? '/'} replace /> : <Outlet />
}
