import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/account')({
  component: () => <div>Hello /user/account!</div>,
})
