import { expect, test } from '@playwright/test'
import { API_URL } from '../test-env.js'
import { signUp } from './helpers.js'

const column = (page, name) => page.getByRole('region', { name, exact: true })
const save = (page) => page.getByRole('dialog').getByRole('button', { name: 'Save' }).click()

/** Opens the board of a new project that has these tasks. */
async function openBoard(page, ...tasks) {
  const { add } = await signUp(page)
  const project = await add('/projects', { name: 'Website' })
  for (const task of tasks) await add('/tasks', { projectId: project.id, ...task })
  await page.goto(`/projects/${project.id}`)
  await expect(page.getByRole('heading', { name: 'Website' })).toBeVisible()
}

test('TASK-01 a task with only a title gets the default values', async ({ page }) => {
  await openBoard(page)
  await page.getByRole('button', { name: 'Add task' }).click()
  await page.getByLabel('Title').fill('Write tests')
  await save(page)

  await expect(column(page, 'To Do')).toContainText('Write tests')
  await expect(column(page, 'To Do')).toContainText('Medium')
  await expect(column(page, 'To Do')).not.toContainText('Due')
})

test('TASK-03 a task needs a title', async ({ page }) => {
  await openBoard(page)
  await page.getByRole('button', { name: 'Add task' }).click()
  await save(page)

  await expect(page.getByRole('dialog')).toContainText('Task title is required.')
})

test('TASK-06, TASK-08 a due date can be added and removed', async ({ page }) => {
  await openBoard(page, { title: 'Write tests' })
  await page.getByRole('button', { name: 'Edit Write tests' }).click()
  await page.getByLabel('Due date').fill('2030-01-31')
  await save(page)
  await expect(column(page, 'To Do')).toContainText('Due 31 Jan 2030')

  await page.getByRole('button', { name: 'Edit Write tests' }).click()
  await page.getByLabel('Due date').fill('')
  await save(page)
  await expect(column(page, 'To Do')).not.toContainText('Due')
})

test('TASK-07, TASK-11 changing the status moves the card and nothing else (BUG-001)', async ({
  page,
}) => {
  await openBoard(
    page,
    { title: 'Write tests', description: 'For the board', priority: 'High' },
    { title: 'Second task' },
  )
  const saved = page.waitForResponse((response) => response.request().method() === 'PATCH')
  await page.getByRole('combobox', { name: 'Status of Write tests' }).click()
  await page.getByRole('option', { name: 'Done' }).click()
  await saved
  await page.reload() // shows what the server saved, not only what the page changed

  const card = column(page, 'Done').getByRole('listitem')
  await expect(card).toContainText('Write tests')
  await expect(card).toContainText('For the board')
  await expect(card).toContainText('High')
  await expect(page.getByRole('complementary')).toContainText('50%')
})

test('TASK-10 deleting a task asks first', async ({ page }) => {
  await openBoard(page, { title: 'Write tests' })
  await page.getByRole('button', { name: 'Delete Write tests' }).click()
  await page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click()

  await expect(page.getByRole('heading', { name: 'Write tests' })).toHaveCount(0)
})

test('UI-06 a failed save keeps what was typed', async ({ page }) => {
  await openBoard(page)
  await page.route(`${API_URL}/tasks`, (route) =>
    route.fulfill({
      status: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: { message: 'Something went wrong on the server. Please try again.' },
    }),
  )
  await page.getByRole('button', { name: 'Add task' }).click()
  await page.getByLabel('Title').fill('Write tests')
  await save(page)

  await expect(page.getByRole('alert')).toContainText('Could not save.')
  await expect(page.getByLabel('Title')).toHaveValue('Write tests')
})

test('UI-01 shows a message and a retry when the server is offline', async ({ page }) => {
  await signUp(page)
  await page.route(`${API_URL}/**`, (route) => route.abort())
  await page.reload()
  await expect(page.getByText('Cannot connect to the server.')).toBeVisible()

  await page.unroute(`${API_URL}/**`)
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByRole('heading', { name: 'Overview' })).toBeVisible()
})
