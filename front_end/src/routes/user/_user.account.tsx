import { createFileRoute, useRouteContext } from '@tanstack/react-router'

export const Route = createFileRoute('/user/_user/account')({
  component: C,
})


function C() {
  const userInfo = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[0]!.info
    },
  })

  return (
    <div>
      lkdsfjs
    </div>
  )

}