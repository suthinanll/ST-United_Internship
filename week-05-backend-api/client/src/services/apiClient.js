const BASE_URL = import.meta.env.VITE_API_URL
const TOKEN_KEY = 'taskflow-token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

let onSignedOut = () => {}
/** AuthProvider uses this to react when the server no longer accepts the token. */
export const setSignedOutHandler = (handler) => {
  onSignedOut = handler
}

/**
 * `status` is the HTTP status code, or 0 when the server could not be reached.
 * `fields` holds one message per form field, when the server sent any.
 */
export class ApiError extends Error {
  constructor(message, status, fields = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fields = fields
  }
}

/** Every API call goes through here, so the token and errors are handled in one place. */
export async function request(path, { method = 'GET', body } = {}) {
  const token = getToken()
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Cannot connect to the server.', 0)
  }

  if (response.status === 204) return null
  const data = await response.json().catch(() => null)
  if (response.ok) return data

  if (response.status === 401 && token) {
    clearToken()
    onSignedOut()
  }
  const message = data?.message ?? 'Something went wrong. Please try again.'
  throw new ApiError(message, response.status, data?.errors)
}
