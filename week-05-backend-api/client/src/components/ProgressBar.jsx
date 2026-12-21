import { Progress } from '@/components/ui/progress'

export default function ProgressBar({ value }) {
  return (
    <div className="grid gap-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Progress</span>
        <span className="font-semibold">{value}%</span>
      </div>
      <Progress value={value} aria-label="Progress" />
    </div>
  )
}
