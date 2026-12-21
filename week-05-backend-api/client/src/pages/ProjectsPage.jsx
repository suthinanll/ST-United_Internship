import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import ConfirmDialog from '@/components/ConfirmDialog'
import { EmptyState, LoadError, Loading } from '@/components/PageStates'
import ProjectForm from '@/components/ProjectForm'
import ProjectList from '@/components/ProjectList'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useApi } from '@/hooks/useApi'
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
} from '@/services/projectService'
import { getTasks } from '@/services/taskService'

const loadProjects = async () => {
  const [projects, tasks] = await Promise.all([getProjects(), getTasks()])
  return { projects, tasks }
}

export default function ProjectsPage() {
  const { data, error, loading, retry, setData } = useApi(loadProjects)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ open: false, project: null })
  const [removal, setRemoval] = useState({ open: false, project: null })

  if (loading) return <Loading />
  if (error) return <LoadError error={error} onRetry={retry} />

  const { projects, tasks } = data
  const matches = projects.filter((project) =>
    project.name.toLowerCase().includes(search.trim().toLowerCase()),
  )

  const setProjects = (update) =>
    setData((current) => ({ ...current, projects: update(current.projects) }))

  async function handleSave(values) {
    if (form.project) {
      const saved = await updateProject(form.project.id, values)
      setProjects((list) => list.map((item) => (item.id === saved.id ? saved : item)))
    } else {
      const created = await createProject(values)
      setProjects((list) => [...list, created])
    }
  }

  async function handleDelete() {
    const { id } = removal.project
    await deleteProject(id)
    setData((current) => ({
      projects: current.projects.filter((item) => item.id !== id),
      tasks: current.tasks.filter((task) => task.projectId !== id),
    }))
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Projects</h1>
        <Button size="lg" onClick={() => setForm({ open: true, project: null })}>
          <Plus /> Add project
        </Button>
      </div>

      <div className="relative w-full max-w-md">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          aria-label="Search projects by name"
          placeholder="Search projects by name"
          className="h-11 rounded-full bg-card pl-11"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {projects.length === 0 && <EmptyState>No projects yet. Add your first one.</EmptyState>}
      {projects.length > 0 && matches.length === 0 && (
        <EmptyState>No projects match your search</EmptyState>
      )}
      <ProjectList
        projects={matches}
        tasks={tasks}
        onEdit={(project) => setForm({ open: true, project })}
        onDelete={(project) => setRemoval({ open: true, project })}
      />

      <ProjectForm
        {...form}
        onSave={handleSave}
        onClose={() => setForm((current) => ({ ...current, open: false }))}
      />
      <ConfirmDialog
        open={removal.open}
        title="Delete this project?"
        description={`"${removal.project?.name}" and all of its tasks will be deleted. This cannot be undone.`}
        onConfirm={handleDelete}
        onClose={() => setRemoval((current) => ({ ...current, open: false }))}
      />
    </div>
  )
}
