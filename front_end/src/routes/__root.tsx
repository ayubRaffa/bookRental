import {
  ErrorComponent,
  Link,
  Outlet,
  createRootRouteWithContext,
  useRouteContext,
  useRouterState,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClient } from '@tanstack/react-query'
import { LuLoader } from "react-icons/lu";
// import { Aside } from '@/ui/Aside';
import { useEffect, useState } from 'react';
import { useUser } from '../lib/user';
import Navbar from '../ui/Navbar';
import { Aside } from '../ui/Aside';
// import Navbar from '@/ui/Navbar';
// import { useUser } from '@/lib/user';


export interface Context {
  queryClient: QueryClient,
  userState: ReturnType<typeof useUser> | [undefined, undefined],
  // dialogRef: React.RefObject<HTMLDialogElement> |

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
    <div className='max-w-[100vw] overscroll-none '>
      <Navbar active={active} setActive={setActive} />

      <div className="relative min-h-screen max-w-5xl mx-auto p-4 md:p-6 lg:p-10">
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
