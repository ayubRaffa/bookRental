import { UserDataFn } from '@/lib/bookQueriesOptions'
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
    return { ...userState }
  },
})

function C() {
  const user = useLoaderData({ from: '/user/_user' })
  if (user.status === 'loggedIn') {
    return <Outlet />
  }

  return user.status === 'verifying' ? <Verify /> : <Verify />
}
