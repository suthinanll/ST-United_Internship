import { Modal } from '@/components/Modal'
import PriorityBadge from '@/components/PriorityBadge'
import { Button } from '@/components/ui/button'
import { DialogFooter } from '@/components/ui/dialog'
import { formatDate, getDueLabel } from '@/lib/tasks'

function Detail({ label, children }) {
  return (
    <div className="grid content-start justify-items-start gap-1.5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium">{children}</dd>
    </div>
  )
}

function DueDate({ task }) {
  if (!task.dueDate) return 'No due date'
  const dueLabel = task.status === 'Done' ? '' : getDueLabel(task.dueDate)
  return (
    <>
      {formatDate(task.dueDate)}
      {dueLabel && <span className="block text-destructive">{dueLabel}</span>}
    </>
  )
}

/** Shows everything about one task, including the full description. */
export default function TaskDetails({ open, task, projectName, onEdit, onDelete, onClose }) {
  if (!task) return null

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={<span className="pr-6 leading-snug wrap-anywhere">{task.title}</span>}
      description={projectName}
    >
      <dl className="grid grid-cols-3 gap-4 rounded-2xl bg-muted p-4">
        <Detail label="Status">{task.status}</Detail>
        <Detail label="Priority">
          <PriorityBadge priority={task.priority} />
        </Detail>
        <Detail label="Due date">
          <DueDate task={task} />
        </Detail>
      </dl>
      <section className="grid min-w-0 gap-1.5">
        <h3 className="text-sm text-muted-foreground">Description</h3>
        <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-line">
          {task.description || 'No description'}
        </p>
      </section>
      <DialogFooter>
        <Button variant="outline" onClick={() => onDelete(task)}>
          Delete
        </Button>
        <Button onClick={() => onEdit(task)}>Edit</Button>
      </DialogFooter>
    </Modal>
  )
}
