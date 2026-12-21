export const STATUSES = ['To Do', 'In Progress', 'Done']
export const PRIORITIES = ['Low', 'Medium', 'High']

/** Returns e.g. { 'To Do': 2, 'In Progress': 1, Done: 2 }. */
export function countByStatus(tasks) {
  return Object.fromEntries(
    STATUSES.map((status) => [status, tasks.filter((task) => task.status === status).length]),
  )
}

/** Done ÷ all tasks × 100, rounded. A project with no tasks is 0%. */
export function getProgress(tasks) {
  if (tasks.length === 0) return 0
  return Math.round((countByStatus(tasks).Done / tasks.length) * 100)
}

/** '2026-12-25' -> '25 Dec 2026'. Built from parts so the time zone cannot shift the day. */
export function formatDate(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/** Today in the user's own time zone, as 'YYYY-MM-DD' (the same format as dueDate). */
const getToday = () => new Date().toLocaleDateString('en-CA')

/** '' when the date is still ahead. */
export function getDueLabel(dueDate) {
  const today = getToday()
  if (dueDate < today) return 'Overdue'
  return dueDate === today ? 'Due today' : ''
}

/** Unfinished tasks with a due date, earliest first. */
export function getUpcomingTasks(tasks, limit) {
  return tasks
    .filter((task) => task.dueDate && task.status !== 'Done')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, limit)
}
