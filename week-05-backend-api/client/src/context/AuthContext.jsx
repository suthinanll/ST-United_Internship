import { createContext, useContext, useEffect, useMemo } from 'react'
import { LoadError, Loading } from '@/components/PageStates'
import { useApi } from '@/hooks/useApi'
import { setSignedOutHandler } from '@/services/apiClient'
import * as authService from '@/services/authService'

const AuthContext = createContext(null)

/** { user, login, register, logout }. `user` is null when nobody is signed in. */
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const { data: user, error, loading, retry, setData } = useApi(authService.getCurrentUser)

  useEffect(() => {
    setSignedOutHandler(() => setData(() => null))
  }, [setData])

  const value = useMemo(() => {
    const setUser = (next) => setData(() => next)
    return {
      user,
      login: async (values) => setUser(await authService.login(values)),
      register: async (values) => setUser(await authService.register(values)),
      logout: () => {
        authService.logout()
        window.location.replace('/login') // a fresh page, so nothing is left for the next user
      },
    }
  }, [user, setData])

  if (loading) return <Loading />
  if (error) return <LoadError error={error} onRetry={retry} />
  return <AuthContext value={value}>{children}</AuthContext>
}
