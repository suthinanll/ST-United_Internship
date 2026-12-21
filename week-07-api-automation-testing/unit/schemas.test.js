import { describe, expect, test } from 'vitest'
import {
  createProjectSchema,
  createTaskSchema,
  registerSchema,
  updateTaskSchema,
} from '../../week-05-backend-api/server/src/schemas.js'

/** The first error message for these values, or null when they are valid. */
const errorFor = (schema, values) => schema.safeParse(values).error?.issues[0].message ?? null

describe('register', () => {
  const account = { name: 'Alex', email: 'alex@example.com', password: '12345678' }
  const errorWith = (changes) => errorFor(registerSchema, { ...account, ...changes })

  test.each(['plain', 'a@b', '@example.com', 'a b@example.com'])(
    'AUTH-03 rejects the email "%s"',
    (email) => {
      expect(errorWith({ email })).toBe('Enter a valid email address.')
    },
  )

  test('AUTH-04 rejects a password of 7 characters', () => {
    expect(errorWith({ password: '1234567' })).toBe('Password must be at least 8 characters.')
  })

  test('AUTH-05 accepts a password of 8 characters', () => {
    expect(errorWith({ password: '12345678' })).toBeNull()
  })

  test('AUTH-07 saves the email in lower case without spaces', () => {
    const result = registerSchema.parse({ ...account, email: ' Alex@Example.COM ' })
    expect(result.email).toBe('alex@example.com')
  })
})

describe('project', () => {
  test('PROJ-03 rejects a name with only spaces', () => {
    expect(errorFor(createProjectSchema, { name: '   ' })).toBe('Project name is required.')
  })

  test('PROJ-04 accepts a name of 100 characters', () => {
    expect(errorFor(createProjectSchema, { name: 'a'.repeat(100) })).toBeNull()
  })

  test('PROJ-05 rejects a name of 101 characters', () => {
    expect(errorFor(createProjectSchema, { name: 'a'.repeat(101) })).toBe(
      'Project name can be at most 100 characters.',
    )
  })
})

describe('task', () => {
  const errorWith = (changes) =>
    errorFor(createTaskSchema, { projectId: 1, title: 'Task', ...changes })

  test('TASK-04 accepts a title of 200 characters', () => {
    expect(errorWith({ title: 'a'.repeat(200) })).toBeNull()
  })

  test('TASK-05 rejects a title of 201 characters', () => {
    expect(errorWith({ title: 'a'.repeat(201) })).toBe(
      'Task title can be at most 200 characters.',
    )
  })

  test('TASK-12 rejects a date that does not exist', () => {
    const message = 'Due date must be a real date, as YYYY-MM-DD.'
    expect(errorWith({ dueDate: '2027-02-30' })).toBe(message)
    expect(errorWith({ dueDate: '2027-02-28' })).toBeNull()
  })

  test('TASK-07 changing only the status adds no other values', () => {
    expect(updateTaskSchema.parse({ status: 'Done' })).toEqual({ status: 'Done' })
  })
})
