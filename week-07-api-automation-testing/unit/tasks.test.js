import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import {
  countByStatus,
  formatDate,
  getDueLabel,
  getProgress,
  getUpcomingTasks,
} from '../../week-05-backend-api/client/src/lib/tasks.js'

const withStatus = (...statuses) => statuses.map((status) => ({ status }))

describe('countByStatus', () => {
  test('counts each status, and 0 for a status without tasks', () => {
    const tasks = withStatus('To Do', 'Done', 'Done')
    expect(countByStatus(tasks)).toEqual({ 'To Do': 1, 'In Progress': 0, Done: 2 })
  })
})

describe('getProgress', () => {
  test('HOME-05 rounds to a whole percent', () => {
    expect(getProgress(withStatus('Done', 'To Do', 'To Do'))).toBe(33)
    expect(getProgress(withStatus('Done', 'Done', 'To Do'))).toBe(67)
  })

  test('HOME-06 a project without tasks is 0%', () => {
    expect(getProgress([])).toBe(0)
  })

  test('all tasks done is 100%', () => {
    expect(getProgress(withStatus('Done', 'Done'))).toBe(100)
  })
})

describe('getDueLabel', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2027, 0, 5, 12)) // 5 Jan 2027, so the result never depends on today
  })
  afterEach(() => vi.useRealTimers())

  test('HOME-03 yesterday is overdue', () => {
    expect(getDueLabel('2027-01-04')).toBe('Overdue')
  })

  test('HOME-04 today is due today, and tomorrow has no label', () => {
    expect(getDueLabel('2027-01-05')).toBe('Due today')
    expect(getDueLabel('2027-01-06')).toBe('')
  })
})

describe('getUpcomingTasks', () => {
  const tasks = [
    { title: 'later', status: 'To Do', dueDate: '2027-01-09' },
    { title: 'finished', status: 'Done', dueDate: '2027-01-01' },
    { title: 'no date', status: 'To Do', dueDate: null },
    { title: 'sooner', status: 'In Progress', dueDate: '2027-01-03' },
  ]

  test('HOME-02 leaves out finished and undated tasks, earliest first', () => {
    expect(getUpcomingTasks(tasks, 5).map((task) => task.title)).toEqual(['sooner', 'later'])
  })

  test('returns no more than the limit', () => {
    expect(getUpcomingTasks(tasks, 1)).toHaveLength(1)
  })
})

test('formatDate shows day, month and year', () => {
  expect(formatDate('2026-12-25')).toBe('25 Dec 2026')
})
