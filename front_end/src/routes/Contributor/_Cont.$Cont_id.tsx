import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/Contributor/_Cont/$Cont_id')({
  component: () => <div>Hello /Contributor/_Cont/$Cont_id!</div>,
})
