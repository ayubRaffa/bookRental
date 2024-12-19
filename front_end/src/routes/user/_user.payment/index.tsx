import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/_user/payment/')({
  component: () => <div>Hello /user/payment/!</div>,
})
  