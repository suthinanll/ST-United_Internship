const BASE_URL = import.meta.env.VITE_API_URL

/** `status` is the HTTP status code, or 0 when the server could not be reached. */
export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function messageFor(status) {
  if (status === 404) return 'We could not find what you were looking for.'
  if (status >= 500) return 'Something went wrong on the server. Please try again.'
  return 'The request could not be completed. Please try again.'
}

/** Every API call goes through here, so errors are handled in one place. */
export async function request(path, { method = 'GET', body } = {}) {
  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError('Cannot connect to the server.', 0)
  }

  if (!response.ok) throw new ApiError(messageFor(response.status), response.status)
  if (response.status === 204) return null
  return response.json()
}
