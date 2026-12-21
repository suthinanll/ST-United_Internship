/** All settings come from .env. See .env.example. */
export const PORT = Number(process.env.PORT) || 4000
export const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173'
export const DB_FILE = process.env.DB_FILE || 'data/taskflow.db'
export const JWT_SECRET = process.env.JWT_SECRET

if (!JWT_SECRET || JWT_SECRET.length < 32) {
  console.error('JWT_SECRET is missing or too short. Set it in server/.env (see .env.example).')
  process.exit(1)
}
