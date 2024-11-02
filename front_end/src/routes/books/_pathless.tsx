import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/books/_pathless')({
  component: () => {
    return (

      <div>
        books/_pathless
        < Outlet />
      </div>
    )
  },
})
