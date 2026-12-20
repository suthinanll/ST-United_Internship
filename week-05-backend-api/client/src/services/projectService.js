import { request } from './apiClient'

const pathTo = (id) => `/projects/${encodeURIComponent(id)}`

export const getProjects = () => request('/projects')

export const getProject = (id) => request(pathTo(id))

export const createProject = (data) => request('/projects', { method: 'POST', body: data })

export const updateProject = (id, data) => request(pathTo(id), { method: 'PATCH', body: data })

/** The server deletes the project's tasks too. */
export const deleteProject = (id) => request(pathTo(id), { method: 'DELETE' })
