import { defineConfig } from 'vitest/config'
import { SERVER_ENV } from './test-env.js'

export default defineConfig({
  test: {
    include: ['unit/**/*.test.js'],
    env: { ...SERVER_ENV, DB_FILE: ':memory:' },
  },
})
