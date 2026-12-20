import ProgressBar from '@/components/ProgressBar'
import { countByStatus, getProgress, STATUSES } from '@/lib/tasks'

/** The panel next to the board: name, progress and task counts. */
export default function ProjectSummary({ project, tasks }) {
  const counts = countByStatus(tasks)

  return (
    <aside className="grid min-w-0 gap-6 rounded-3xl border bg-card p-6 shadow-sm">
      <div className="grid min-w-0 gap-2">
        <h1 className="text-xl font-semibold wrap-anywhere">{project.name}</h1>
        {project.description && (
          <p className="text-sm wrap-anywhere text-muted-foreground">{project.description}</p>
        )}
      </div>
      <ProgressBar value={getProgress(tasks)} />
      <dl className="grid gap-3 text-sm">
        {STATUSES.map((status) => (
          <div key={status} className="flex justify-between">
            <dt className="text-muted-foreground">{status}</dt>
            <dd className="font-semibold">{counts[status]}</dd>
          </div>
        ))}
        <div className="flex justify-between border-t pt-3 font-semibold">
          <dt>All tasks</dt>
          <dd>{tasks.length}</dd>
        </div>
      </dl>
    </aside>
  )
}
