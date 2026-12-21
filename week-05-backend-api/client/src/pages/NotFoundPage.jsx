import { Message } from '@/components/PageStates'

export default function NotFoundPage() {
  return (
    <Message title="Page not found" linkTo="/" linkLabel="Back to home">
      The page you are looking for does not exist.
    </Message>
  )
}
