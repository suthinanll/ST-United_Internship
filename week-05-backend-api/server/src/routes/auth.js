import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UniqueConstraintError } from 'sequelize'
import { JWT_SECRET } from '../config.js'
import { User } from '../db.js'
import { HttpError, requireAuth, validate } from '../middleware.js'
import { loginSchema, registerSchema } from '../schemas.js'

const router = Router()

// Never send the password hash to the browser.
const publicUser = ({ id, name, email }) => ({ id, name, email })

const createSession = (user) => ({
  token: jwt.sign({}, JWT_SECRET, { subject: String(user.id), expiresIn: '1d' }),
  user: publicUser(user),
})

router.post('/register', validate(registerSchema), async (req, res) => {
  const { name, email, password } = req.body
  const passwordHash = await bcrypt.hash(password, 10)
  try {
    const user = await User.create({ name, email, passwordHash })
    res.status(201).json(createSession(user))
  } catch (err) {
    if (!(err instanceof UniqueConstraintError)) throw err
    const message = 'This email already has an account.'
    throw new HttpError(409, message, { email: message })
  }
})

router.post('/login', validate(loginSchema), async (req, res) => {
  const user = await User.findOne({ where: { email: req.body.email } })
  const matches = user && (await bcrypt.compare(req.body.password, user.passwordHash))
  // The same message for both cases, so nobody can find out which emails have an account.
  if (!matches) throw new HttpError(401, 'Email or password is incorrect.')
  res.json(createSession(user))
})

router.get('/me', requireAuth, (req, res) => {
  res.json(publicUser(req.user))
})

export default router
