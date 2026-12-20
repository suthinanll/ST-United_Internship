import jwt from 'jsonwebtoken'
import { JWT_SECRET } from './config.js'
import { User } from './db.js'

/** Throw this in a route to answer with that status and message. */
export class HttpError extends Error {
  constructor(status, message, errors) {
    super(message)
    this.status = status
    this.errors = errors
  }
}

/** Checks the request body, and replaces it with the cleaned values. */
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) {
    const errors = {}
    for (const issue of result.error.issues) {
      const field = issue.path.join('.') || 'body'
      errors[field] ??= issue.message
    }
    throw new HttpError(400, Object.values(errors)[0], errors)
  }
  req.body = result.data
  next()
}

/** Turns /projects/:id into a number. Anything else cannot exist, so it is a 404. */
export function parseId(req, res, next, value) {
  if (!/^[1-9]\d{0,14}$/.test(value)) throw new HttpError(404, 'Not found.')
  req.id = Number(value)
  next()
}

/** Only lets signed-in users through, and puts them in req.user. */
export async function requireAuth(req, res, next) {
  const token = req.get('Authorization')?.match(/^Bearer (.+)$/i)?.[1]
  let userId
  try {
    userId = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] }).sub
  } catch {
    throw new HttpError(401, 'Please sign in.')
  }
  req.user = await User.findByPk(userId)
  if (!req.user) throw new HttpError(401, 'Please sign in.')
  next()
}

export function notFound() {
  throw new HttpError(404, 'Not found.')
}

// Express knows this is the error handler because it takes four arguments.
export function handleError(err, req, res, next) {
  if (res.headersSent) return next(err)
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'The request body is not valid JSON.' })
  }
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: err.message, errors: err.errors })
  }
  console.error(err) // details stay in the server log, not in the answer
  res.status(500).json({ message: 'Something went wrong on the server. Please try again.' })
}
