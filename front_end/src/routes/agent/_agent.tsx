import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'


const roles = ["user", "agent", "admin"] as const


export const Route = createFileRoute('/agent/_agent')({
  beforeLoad({ context: { userState } }) {
    const role = userState[0].info?.role || "user"
    if (roles.indexOf(role) < 1)
      throw redirect({ to: "/" })
  },

  component: () => <Outlet />,
})


