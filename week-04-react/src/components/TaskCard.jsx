import { cn } from 'cn'
import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import OptionSelect from '@/components/OptionSelect'
import PriorityBadge from '@/components/PriorityBadge'
import { Button } from '@/components/ui/button'
import { formatDate, STATUSES } from '@/lib/tasks'

const CARD_COLORS = {
  Low: 'border-green-400 bg-green-50',
  Medium: 'border-orange-400 bg-orange-50',
  High: 'border-red-400 bg-red-50',
}

export default function TaskCard({ task, onOpen, onStatusChange, onEdit, onDelete }) {
  return (
    <li className={cn('grid min-w-0 grid-cols-1 gap-3 rounded-2xl border p-4', CARD_COLORS[task.priority])}>
      <div className="flex items-center justify-between">
        <PriorityBadge priority={task.priority} />
        <div className="-mr-2 flex">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Edit ${task.title}`}
            onClick={() => onEdit(task)}
          >
            <Pencil />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Delete ${task.title}`}
            onClick={() => onDelete(task)}
          >
            <Trash2 />
          </Button>
        </div>
      </div>
      <div className="grid min-w-0 gap-1">
        <h3 className="font-medium wrap-anywhere">
          <button
            type="button"
            className="rounded-sm text-left hover:text-primary hover:underline"
            onClick={() => onOpen(task)}
          >
            {task.title}
          </button>
        </h3>
        {task.description && (
          <p className="line-clamp-2 text-sm wrap-anywhere text-slate-600">{task.description}</p>
        )}
      </div>
      {task.dueDate && (
        <p className="flex items-center gap-1.5 text-xs text-slate-600">
          <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />
          Due {formatDate(task.dueDate)}
        </p>
      )}
      <OptionSelect
        className="w-full bg-card"
        aria-label={`Status of ${task.title}`}
        options={STATUSES}
        value={task.status}
        onChange={(status) => onStatusChange(task, status)}
      />
    </li>
  )
}
