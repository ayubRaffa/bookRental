import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/Contributor/_Cont')({
  component: () => (
    <div>
      <Outlet />
    </div>
  ),
})
