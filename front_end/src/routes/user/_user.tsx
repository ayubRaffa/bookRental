import { ErrorC } from '@/components/errs/ErrorC'
import SignIn from '@/ui/user/SignIn'
import SignUp from '@/ui/user/SignUp'
import Verify from '@/ui/user/Verify'
import {
  createFileRoute,
  Navigate,
  Outlet,
  useLoaderData,
  useLocation,
  useNavigate,
  useRouteContext,
} from '@tanstack/react-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export const Route = createFileRoute('/user/_user')({
  component: C,
  errorComponent: ErrorC,
  loader({ context: { userState } }) {
    return userState[0]
  },
})

function C() {
  useTranslation(["user"])

  const user = useLoaderData({ from: '/user/_user' })
  const { __tempKey } = useLocation().state



  if (user.status === 'loggedIn') {
    return user.info?.role === "agent"
      ? <Navigate to={"/agent/rents"} replace />
      : __tempKey?.startsWith("loggedIn")
        ? <Navigate to={__tempKey.substring(8)} replace />
        : <div className={"md:max-w-screen-md"}>
          <Outlet />
        </div>
  }
  return (
    <div className={"sm:max-w-screen-sm mx-auto "}>
      {user.status === 'verifying'
        ? <Verify />
        : user.status === 'visiter'
          ? <SignUp />
          : <SignIn />}
    </div>
  )

}
