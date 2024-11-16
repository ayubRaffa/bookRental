import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/series/_Series/$series_id')({
  component: () => <div>Hello /series/_Series/$series_id!</div>,
})
