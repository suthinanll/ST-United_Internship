import { clearToken, getToken, request, saveToken } from './apiClient'

async function startSession(path, values) {
  const { token, user } = await request(path, { method: 'POST', body: values })
  saveToken(token)
  return user
}

export const login = (values) => startSession('/auth/login', values)

export const register = (values) => startSession('/auth/register', values)

export const logout = clearToken

/** The signed-in user, or null. The server decides whether a saved token is still valid. */
export async function getCurrentUser() {
  if (!getToken()) return null
  try {
    return await request('/auth/me')
  } catch (error) {
    if (error.status === 401) return null
    throw error
  }
}
