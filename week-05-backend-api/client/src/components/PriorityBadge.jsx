import { cn } from 'cn'

const COLORS = {
  Low: 'bg-green-100 text-green-800',
  Medium: 'bg-orange-100 text-orange-800',
  High: 'bg-red-100 text-red-800',
}

export default function PriorityBadge({ priority }) {
  return (
    <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-medium', COLORS[priority])}>
      {priority}
    </span>
  )
}
