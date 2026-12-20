import { Link } from 'react-router-dom'
import { EmptyState, LoadError, Loading } from '@/components/PageStates'
import PriorityBadge from '@/components/PriorityBadge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useApi } from '@/hooks/useApi'
import {
  countByStatus,
  formatDate,
  getDueLabel,
  getProgress,
  getUpcomingTasks,
  STATUSES,
} from '@/lib/tasks'
import { getProjects } from '@/services/projectService'
import { getTasks } from '@/services/taskService'

const MAX_ROWS = 5

const loadSummary = async () => {
  const [projects, tasks] = await Promise.all([getProjects(), getTasks()])
  return { projects, tasks }
}

function StatCard({ label, value }) {
  return (
    <div className="flex flex-col-reverse gap-1 rounded-3xl border bg-card p-5 shadow-sm">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-3xl font-semibold">{value}</dd>
    </div>
  )
}

function Panel({ title, children }) {
  return (
    <section className="min-w-0 rounded-3xl border bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function DueSoon({ projects, tasks }) {
  const upcoming = getUpcomingTasks(tasks, MAX_ROWS)
  if (upcoming.length === 0) return <EmptyState>No unfinished tasks with a due date</EmptyState>

  return (
    <ul className="-mx-3">
      {upcoming.map((task) => {
        const dueLabel = getDueLabel(task.dueDate)
        return (
          <li key={task.id}>
            <Link
              to={`/projects/${task.projectId}`}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl px-3 py-3 hover:bg-accent"
            >
              <span className="min-w-0 flex-1 basis-48">
                <span className="block font-medium wrap-anywhere">{task.title}</span>
                <span className="block text-sm wrap-anywhere text-muted-foreground">
                  {projects.find((project) => project.id === task.projectId)?.name}
                </span>
              </span>
              <span className="flex w-full items-center justify-between gap-3 sm:w-auto">
                <PriorityBadge priority={task.priority} />
                <span className="w-24 text-right text-sm">
                  {dueLabel && (
                    <span className="block font-medium text-destructive">{dueLabel}</span>
                  )}
                  <span className="text-muted-foreground">{formatDate(task.dueDate)}</span>
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function ProjectProgress({ projects, tasks }) {
  if (projects.length === 0) return <EmptyState>No projects yet</EmptyState>

  return (
    <ul className="-mx-3">
      {projects.slice(0, MAX_ROWS).map((project) => {
        const progress = getProgress(tasks.filter((task) => task.projectId === project.id))
        return (
          <li key={project.id}>
            <Link
              to={`/projects/${project.id}`}
              className="grid gap-2 rounded-2xl px-3 py-3 hover:bg-accent"
            >
              <span className="flex justify-between gap-4">
                <span className="min-w-0 font-medium wrap-anywhere">{project.name}</span>
                <span className="font-semibold">{progress}%</span>
              </span>
              <Progress value={progress} aria-label={`Progress of ${project.name}`} />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default function HomePage() {
  const { data, error, loading, retry } = useApi(loadSummary)

  if (loading) return <Loading />
  if (error) return <LoadError error={error} onRetry={retry} />

  const { projects, tasks } = data
  const counts = countByStatus(tasks)

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Overview</h1>
          <p className="mt-1 text-muted-foreground">Your projects and tasks at a glance.</p>
        </div>
        <Button asChild size="lg">
          <Link to="/projects">View projects</Link>
        </Button>
      </div>

      <dl className="grid grid-cols-2 gap-4 *:last:col-span-2 md:grid-cols-5 md:*:last:col-span-1">
        <StatCard label="Projects" value={projects.length} />
        <StatCard label="All tasks" value={tasks.length} />
        {STATUSES.map((status) => (
          <StatCard key={status} label={status} value={counts[status]} />
        ))}
      </dl>

      <div className="grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
        <Panel title="Due soon">
          <DueSoon projects={projects} tasks={tasks} />
        </Panel>
        <Panel title="Project progress">
          <ProjectProgress projects={projects} tasks={tasks} />
        </Panel>
      </div>
    </div>
  )
}
