import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/plans/$plan_id')({
  component: () => <div>Hello /user/plans/$plan_id!</div>,
})
