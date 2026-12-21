import { EmptyState } from '@/components/PageStates'
import TaskCard from '@/components/TaskCard'
import { STATUSES } from '@/lib/tasks'

/** One column per status. Every other prop is passed on to the task cards. */
export default function KanbanBoard({ tasks, ...cardProps }) {
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-3">
      {STATUSES.map((status) => {
        const columnTasks = tasks.filter((task) => task.status === status)
        return (
          <section key={status} aria-label={status} className="min-w-0 rounded-3xl bg-muted p-3">
            <h2 className="flex items-center justify-between px-2 pt-1 pb-3 text-sm font-semibold">
              {status}
              <span className="rounded-full bg-card px-2.5 py-0.5 text-xs text-muted-foreground">
                {columnTasks.length}
              </span>
            </h2>
            {columnTasks.length === 0 ? (
              <EmptyState>No tasks yet</EmptyState>
            ) : (
              <ul className="grid gap-3">
                {columnTasks.map((task) => (
                  <TaskCard key={task.id} task={task} {...cardProps} />
                ))}
              </ul>
            )}
          </section>
        )
      })}
    </div>
  )
}
