import {
  ErrorComponent,
  Link,
  Outlet,
  createRootRouteWithContext,
  useRouteContext,
  useRouter,
  useRouterState,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClient } from '@tanstack/react-query'
import { LuLoader } from "react-icons/lu";
import { FaBars, FaBeer, FaBook, FaTimes } from 'react-icons/fa';
import { AiOutlineBars } from "react-icons/ai";
import { Aside } from '@/ui/Aside';
import { useCallback, useEffect, useState } from 'react';
import Navbar from '@/ui/Navbar';
import { bookDetails } from '../../../utils/types'
import { user, useUser } from '@/utils/utils';
// useUser
export interface Context {
  queryClient: QueryClient,
  userState: ReturnType<typeof useUser> | [undefined, undefined]
}

export const Route = createRootRouteWithContext<Context>()({
  component: RootComponent,
  onError(err) {
    console.log("🚀 ~ onError ~ err:", err.message)

  },
  errorComponent: ({ error }) => {
    return (
      <ErrorComponent error={error} />
    )
  },
  pendingComponent() {
    return (
      <>
        <div>
          <LuLoader />
        </div>
      </>
    )
  },
  notFoundComponent: () => {
    return (
      <div>
        <p>This is the notFoundComponent configured on root route</p>
        <Link to="/">Start Over</Link>
      </div>
    )
  },
})

function RootComponent() {

  const { status } = useRouterState()
  const [active, setActive] = useState(false)
  // const { user } = useRouteContext({ from: "/" })

  // console.log('user', user)

  useEffect(() => {
    setActive(false)
  }, [status])

  return (
    <div className='App arabic'>
      <Navbar active={active} setActive={setActive} />

      <div className="relative min-h-screen max-w-5xl mx-auto p-4 md:6 lg:10">
        <Aside active={active} setActive={setActive} />
        <div className="">
          <Outlet />
        </div>

      </div>
      {/* <ReactQueryDevtools /> */}
      <TanStackRouterDevtools position="bottom-right" />
    </div>
  )
}
