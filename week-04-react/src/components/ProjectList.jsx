import { Link } from 'react-router-dom'
import { Pencil, Trash2 } from 'lucide-react'
import ProgressBar from '@/components/ProgressBar'
import { Button } from '@/components/ui/button'
import { getProgress } from '@/lib/tasks'

export default function ProjectList({ projects, tasks, onEdit, onDelete }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => {
        const projectTasks = tasks.filter((task) => task.projectId === project.id)
        return (
          <li
            key={project.id}
            className="flex min-w-0 flex-col gap-4 rounded-3xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="min-w-0 text-lg font-semibold wrap-anywhere">
                <Link to={`/projects/${project.id}`} className="hover:text-primary">
                  {project.name}
                </Link>
              </h2>
              <div className="-mt-1 -mr-2 flex shrink-0">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Edit ${project.name}`}
                  onClick={() => onEdit(project)}
                >
                  <Pencil />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Delete ${project.name}`}
                  onClick={() => onDelete(project)}
                >
                  <Trash2 />
                </Button>
              </div>
            </div>
            <p className="line-clamp-2 text-sm wrap-anywhere text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-auto grid gap-4">
              <ProgressBar value={getProgress(projectTasks)} />
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {projectTasks.length} {projectTasks.length === 1 ? 'task' : 'tasks'}
                </span>
                <Button asChild variant="outline" size="sm">
                  <Link
                    to={`/projects/${project.id}`}
                    aria-label={`Open board for ${project.name}`}
                  >
                    Open board
                  </Link>
                </Button>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
