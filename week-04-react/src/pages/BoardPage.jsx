import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Plus } from 'lucide-react'
import ConfirmDialog from '@/components/ConfirmDialog'
import KanbanBoard from '@/components/KanbanBoard'
import { ActionError, LoadError, Loading, Message } from '@/components/PageStates'
import ProjectSummary from '@/components/ProjectSummary'
import TaskDetails from '@/components/TaskDetails'
import TaskForm from '@/components/TaskForm'
import { Button } from '@/components/ui/button'
import { useApi } from '@/hooks/useApi'
import { getProject } from '@/services/projectService'
import { createTask, deleteTask, getTasksByProject, updateTask } from '@/services/taskService'

export default function BoardPage() {
  const { id } = useParams()
  const loadBoard = useCallback(async () => {
    const [project, tasks] = await Promise.all([getProject(id), getTasksByProject(id)])
    return { project, tasks }
  }, [id])

  const { data, error, loading, retry, setData } = useApi(loadBoard)
  const [details, setDetails] = useState({ open: false, task: null })
  const [form, setForm] = useState({ open: false, task: null })
  const [removal, setRemoval] = useState({ open: false, task: null })
  const [moveError, setMoveError] = useState('')

  if (loading) return <Loading />
  if (error?.status === 404) {
    return <Message title="Project not found" linkTo="/projects" linkLabel="Back to projects" />
  }
  if (error) return <LoadError error={error} onRetry={retry} />

  const { project, tasks } = data

  const setTasks = (update) =>
    setData((current) => ({ ...current, tasks: update(current.tasks) }))
  const patchTask = (taskId, changes) =>
    setTasks((list) => list.map((item) => (item.id === taskId ? { ...item, ...changes } : item)))

  const closeDetails = () => setDetails((current) => ({ ...current, open: false }))

  function openForm(task) {
    closeDetails()
    setForm({ open: true, task })
  }

  function openRemoval(task) {
    closeDetails()
    setRemoval({ open: true, task })
  }

  async function handleSave(values) {
    if (form.task) {
      patchTask(form.task.id, await updateTask(form.task.id, values))
    } else {
      const created = await createTask({ ...values, projectId: project.id })
      setTasks((list) => [...list, created])
    }
  }

  async function handleDelete() {
    const taskId = removal.task.id
    await deleteTask(taskId)
    setTasks((list) => list.filter((item) => item.id !== taskId))
  }

  /** Moves the card right away, and moves it back if the server refuses. */
  async function handleStatusChange(task, status) {
    setMoveError('')
    patchTask(task.id, { status })
    try {
      await updateTask(task.id, { status })
    } catch (err) {
      patchTask(task.id, { status: task.status })
      setMoveError(`Could not move "${task.title}". ${err.message}`)
    }
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Button asChild variant="ghost">
          <Link to="/projects">
            <ArrowLeft /> All projects
          </Link>
        </Button>
        <Button size="lg" onClick={() => openForm(null)}>
          <Plus /> Add task
        </Button>
      </div>

      {moveError && <ActionError>{moveError}</ActionError>}

      <div className="grid items-start gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <ProjectSummary project={project} tasks={tasks} />
        <KanbanBoard
          tasks={tasks}
          onOpen={(task) => setDetails({ open: true, task })}
          onStatusChange={handleStatusChange}
          onEdit={openForm}
          onDelete={openRemoval}
        />
      </div>

      <TaskDetails
        {...details}
        projectName={project.name}
        onEdit={openForm}
        onDelete={openRemoval}
        onClose={closeDetails}
      />
      <TaskForm
        {...form}
        onSave={handleSave}
        onClose={() => setForm((current) => ({ ...current, open: false }))}
      />
      <ConfirmDialog
        open={removal.open}
        title="Delete this task?"
        description={`"${removal.task?.title}" will be deleted. This cannot be undone.`}
        onConfirm={handleDelete}
        onClose={() => setRemoval((current) => ({ ...current, open: false }))}
      />
    </div>
  )
}
