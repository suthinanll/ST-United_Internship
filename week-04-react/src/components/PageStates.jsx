import { Link } from 'react-router-dom'
import { CloudOff, LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Loading() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-24 text-muted-foreground">
      <LoaderCircle className="size-8 animate-spin text-primary" aria-hidden="true" />
      Loading...
    </div>
  )
}

/** Shown instead of the page when its data could not be loaded. */
export function LoadError({ error, onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-24 text-center">
      <CloudOff className="size-10 text-muted-foreground" aria-hidden="true" />
      <p className="font-medium">{error.message}</p>
      <Button onClick={onRetry}>Try again</Button>
    </div>
  )
}

export function Message({ title, children, linkTo, linkLabel }) {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {children && <p className="text-muted-foreground">{children}</p>}
      <Button asChild>
        <Link to={linkTo}>{linkLabel}</Link>
      </Button>
    </div>
  )
}

export function EmptyState({ children }) {
  return (
    <p className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">
      {children}
    </p>
  )
}

/** A save or delete failed. The page and everything typed stay as they are. */
export function ActionError({ children }) {
  return (
    <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
      {children}
    </p>
  )
}
