import { expect, test } from '@playwright/test'
import { newEmail, PASSWORD, signIn, signUp } from './helpers.js'

test('AUTH-01 a new user can register', async ({ page }) => {
  await page.goto('/register')
  await page.getByLabel('Name').fill('New User')
  await page.getByLabel('Email').fill(newEmail())
  await page.getByLabel('Password').fill(PASSWORD)
  await page.getByRole('button', { name: 'Create account' }).click()

  await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible()
  await expect(page.getByRole('banner')).toContainText('New User')
})

test('AUTH-02 empty fields show a message each', async ({ page }) => {
  await page.goto('/register')
  await page.getByRole('button', { name: 'Create account' }).click()

  for (const field of ['Name', 'Email', 'Password']) {
    await expect(page.getByText(`${field} is required.`)).toBeVisible()
  }
})

test('AUTH-06 an email can only be used once', async ({ page }) => {
  const { email } = await signUp(page)
  await page.getByRole('button', { name: 'Sign out' }).click()
  await page.getByRole('link', { name: 'Create an account' }).click()
  await page.getByLabel('Name').fill('Someone Else')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(PASSWORD)
  await page.getByRole('button', { name: 'Create account' }).click()

  await expect(page.getByText('This email already has an account.')).toBeVisible()
})

test('AUTH-08, AUTH-12, AUTH-14 sign out, sign in, and stay signed in after a refresh', async ({
  page,
}) => {
  const { email } = await signUp(page)
  await page.getByRole('button', { name: 'Sign out' }).click()
  await expect(page).toHaveURL('/login')

  await signIn(page, email)
  await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible()

  await page.reload()
  await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible()
})

test('AUTH-09 a wrong password is refused', async ({ page }) => {
  const { email } = await signUp(page)
  await page.getByRole('button', { name: 'Sign out' }).click()
  await signIn(page, email, 'wrong-password')

  await expect(page.getByRole('alert')).toHaveText('Email or password is incorrect.')
  await expect(page).toHaveURL('/login')
})

test('AUTH-13 signing in returns to the page that was asked for', async ({ page }) => {
  const { email } = await signUp(page)
  await page.evaluate(() => localStorage.clear())
  await page.goto('/projects')
  await expect(page).toHaveURL('/login')

  await signIn(page, email)
  await expect(page).toHaveURL('/projects')
})

test('AUTH-15 the next user starts on Home (BUG-002)', async ({ page }) => {
  const { email } = await signUp(page)
  await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click()
  await page.getByRole('button', { name: 'Sign out' }).click()
  await expect(page).toHaveURL('/login')

  await signIn(page, email)
  await expect(page).toHaveURL('/')
})

test('AUTH-16 a token that is not valid goes to Sign in', async ({ page }) => {
  await signUp(page)
  await page.evaluate(() => localStorage.setItem('taskflow-token', 'not-valid'))
  await page.goto('/projects')

  await expect(page).toHaveURL('/login')
})
