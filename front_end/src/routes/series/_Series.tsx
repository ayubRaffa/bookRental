import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/series/_Series')({
  component: () => <div>Hello /series/_Series!</div>,
})
