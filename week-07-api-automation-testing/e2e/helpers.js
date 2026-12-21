import { randomUUID } from 'node:crypto'
import { expect } from '@playwright/test'
import { API_URL } from '../test-env.js'

export const PASSWORD = 'e2e-password'
export const newEmail = () => `e2e-${randomUUID()}@taskflow.test`

/**
 * Creates an account through the API and opens the app signed in.
 * `add(path, data)` creates a project or task for that account, also through the API.
 */
export async function signUp(page, name = 'E2E User') {
  const email = newEmail()
  const response = await page.request.post(`${API_URL}/auth/register`, {
    data: { name, email, password: PASSWORD },
  })
  expect(response.status()).toBe(201)
  const { token } = await response.json()

  await page.goto('/login')
  await page.evaluate((value) => localStorage.setItem('taskflow-token', value), token)
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible()

  async function add(path, data) {
    const created = await page.request.post(`${API_URL}${path}`, {
      data,
      headers: { Authorization: `Bearer ${token}` },
    })
    expect(created.status()).toBe(201)
    return created.json()
  }
  return { email, add }
}

export async function signIn(page, email, password = PASSWORD) {
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('main').getByRole('button', { name: 'Sign in' }).click()
}
