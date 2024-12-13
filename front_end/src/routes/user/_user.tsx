import { UserDataFn } from '@/lib/bookQueriesOptions'
import SignIn from '@/ui/user/SignIn'
import SignUp from '@/ui/user/SignUp'
import Verify from '@/ui/user/Verify'
import {
  createFileRoute,
  Outlet,
  useLoaderData,
  useRouteContext,
} from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/user/_user')({
  component: C,
  loader({ context: { userState } }) {
    return { ...userState[0] }
  },
})

function C() {
  const user = useLoaderData({ from: '/user/_user' })
  if (user.status === 'loggedIn') {
    return <Outlet />
  }
  return (
    <div className={"md:max-w-md md:min-w-[40rem]  mx-auto"}>
      {user.status === 'verifying'
        ? <Verify />
        : user.status === 'visiter'
          ? < SignUp />
          : <SignIn />}
    </div>
  )

}
