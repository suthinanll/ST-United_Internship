import { request } from './apiClient'

const pathTo = (id) => `/tasks/${encodeURIComponent(id)}`

export const getTasks = () => request('/tasks')

export const getTasksByProject = (projectId) =>
  request(`/tasks?projectId=${encodeURIComponent(projectId)}`)

export const createTask = (data) => request('/tasks', { method: 'POST', body: data })

export const updateTask = (id, data) => request(pathTo(id), { method: 'PATCH', body: data })

export const deleteTask = (id) => request(pathTo(id), { method: 'DELETE' })
