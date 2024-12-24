import { createFileRoute, Navigate, useRouteContext } from '@tanstack/react-router'

export const Route = createFileRoute('/user/_user/payment')({
  component: C,
})


function C() {
  const userInfo = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[0]!.info
    },
  })
  if (userInfo) return <Navigate to={"/user/plans"} />
  return (
    <div>
      user payments
    </div>
  )
}