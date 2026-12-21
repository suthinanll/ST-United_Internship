import path from 'node:path'

const root = import.meta.dirname
export const SERVER_DIR = path.join(root, '../week-05-backend-api/server')
export const CLIENT_DIR = path.join(root, '../week-05-backend-api/client')

export const WEB_BUILD = path.join(root, 'test-data/web')

export const API_URL = 'http://localhost:4100/api'
export const WEB_URL = 'http://localhost:5174'

// The tests use their own ports and database, so the data in your app is never touched.
// Nothing here is a real secret: these values only exist while the tests run.
export const SERVER_ENV = {
  PORT: '4100',
  CLIENT_ORIGIN: WEB_URL,
  DB_FILE: path.join(root, 'test-data/taskflow.db'),
  JWT_SECRET: 'only-for-automated-tests-not-a-real-secret',
  DEMO_EMAIL: 'demo@taskflow.test',
  DEMO_PASSWORD: 'taskflow-demo',
}

/** Starts with fresh sample data every time. */
export const START_SERVER = 'node src/seed.js && node src/index.js'
