import SignUp from '@/ui/user/SignUp'
import Verify from '@/ui/user/Verify'
import {
  createFileRoute,
  Outlet,
  useRouteContext,
} from '@tanstack/react-router'

export const Route = createFileRoute('/user/_user/')({
  component: C,
})

function C() {
  const { status } = useRouteContext({
    from: '__root__',
    select(search) {
      return search.userState[0]!.auth
    },
  })
  if (status === 'loggedIn') {
    return <Outlet />
  }

  return status === "verifying" ? (
    <Verify />
  ) : (
    <SignUp />
  )
}
