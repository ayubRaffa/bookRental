import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/_user/account')({
  component: () => <div>Hello /user/account!</div>,
})
