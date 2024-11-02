import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/book/_pathless')({
  component: () => {
    return (
      <div>
        sdfsdf
        <Outlet />
      </div>
    )
  },
})
