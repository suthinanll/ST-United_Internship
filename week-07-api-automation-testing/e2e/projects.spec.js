import { expect, test } from '@playwright/test'
import { SERVER_ENV } from '../test-env.js'
import { signIn, signUp } from './helpers.js'

const card = (page, name) =>
  page.getByRole('listitem').filter({ has: page.getByRole('heading', { name, exact: true }) })

test('HOME-01 Home shows the totals of the sample data', async ({ page }) => {
  await page.goto('/login')
  await signIn(page, SERVER_ENV.DEMO_EMAIL, SERVER_ENV.DEMO_PASSWORD)

  const totals = { Projects: 3, 'All tasks': 15, 'To Do': 6, 'In Progress': 3, Done: 6 }
  for (const [label, value] of Object.entries(totals)) {
    const term = page.getByRole('term').filter({ hasText: label })
    await expect(term.locator('..').getByRole('definition')).toHaveText(String(value))
  }
})

test('PROJ-01, PROJ-11 a new account is empty, then a project can be added', async ({ page }) => {
  await signUp(page)
  await page.goto('/projects')
  await expect(page.getByText('No projects yet. Add your first one.')).toBeVisible()

  await page.getByRole('button', { name: 'Add project' }).click()
  await page.getByRole('dialog').getByLabel('Name').fill('Website')
  await page.getByRole('dialog').getByLabel('Description').fill('Company website')
  await page.getByRole('button', { name: 'Save' }).click()

  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(card(page, 'Website')).toContainText('Company website')
  await expect(card(page, 'Website')).toContainText('0 tasks')
})

test('PROJ-02 a project needs a name', async ({ page }) => {
  await signUp(page)
  await page.goto('/projects')
  await page.getByRole('button', { name: 'Add project' }).click()
  await page.getByRole('button', { name: 'Save' }).click()

  await expect(page.getByRole('dialog')).toContainText('Project name is required.')
})

test('PROJ-06 a project can be renamed', async ({ page }) => {
  const { add } = await signUp(page)
  await add('/projects', { name: 'Old name' })
  await page.goto('/projects')
  await page.getByRole('button', { name: 'Edit Old name' }).click()
  await page.getByRole('dialog').getByLabel('Name').fill('New name')
  await page.getByRole('button', { name: 'Save' }).click()

  await expect(card(page, 'New name')).toBeVisible()
  await expect(card(page, 'Old name')).toHaveCount(0)
})

test('PROJ-07, PROJ-08 deleting asks first, and also deletes the tasks', async ({ page }) => {
  const { add } = await signUp(page)
  const project = await add('/projects', { name: 'Website' })
  await add('/tasks', { projectId: project.id, title: 'Task' })
  await page.goto('/projects')

  await page.getByRole('button', { name: 'Delete Website' }).click()
  await page.getByRole('button', { name: 'Cancel' }).click()
  await expect(card(page, 'Website')).toBeVisible()

  await page.getByRole('button', { name: 'Delete Website' }).click()
  await page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click()
  await expect(page.getByText('No projects yet. Add your first one.')).toBeVisible()

  await page.goto('/')
  const allTasks = page.getByRole('term').filter({ hasText: 'All tasks' })
  await expect(allTasks.locator('..').getByRole('definition')).toHaveText('0')
})

test('PROJ-09, PROJ-10 search finds projects by part of the name', async ({ page }) => {
  const { add } = await signUp(page)
  await add('/projects', { name: 'Website' })
  await add('/projects', { name: 'Mobile app' })
  await page.goto('/projects')

  const search = page.getByRole('searchbox')
  await search.fill('WEB')
  await expect(card(page, 'Website')).toBeVisible()
  await expect(card(page, 'Mobile app')).toHaveCount(0)

  await search.fill('nothing like this')
  await expect(page.getByText('No projects match your search')).toBeVisible()
})

test('PROJ-12, UI-04 a wrong address shows a clear page', async ({ page }) => {
  await signUp(page)
  await page.goto('/projects/wrong-id')
  await expect(page.getByRole('heading', { name: 'Project not found' })).toBeVisible()

  await page.goto('/no-such-page')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})
