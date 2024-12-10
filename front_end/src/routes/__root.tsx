import {
  ErrorComponent,
  Link,
  Outlet,
  createRootRouteWithContext,
  useRouterState,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClient } from '@tanstack/react-query'
import { LuLoader } from "react-icons/lu";
// import { Aside } from '@/ui/Aside';
import { useEffect, useState } from 'react';
// import { useUser } from '../lib/user';
import { Aside } from '../ui/Aside';
import TopBar from '../ui/Navbar';
import { user } from '@/lib/user';
// import Navbar from '@/ui/Navbar';
// import { useUser } from '@/lib/user';


export interface Context {
  queryClient: QueryClient,
  userState: typeof user | undefined,
  // dialogRef: React.RefObject<HTMLDialogElement> |

}

export const Route = createRootRouteWithContext<Context>()({
  component: RootComponent,
  onError(err) {
    console.log("🚀 ~ onError ~ err:", err.message)

  },
  loader(ctx) {
    return ctx.context.userState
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
  // const [user] = useLoaderData({ from: "__root__" })
  // console.log("🚀 ~ RootComponent ~ user:", user)

  // console.log('user', user)

  useEffect(() => {
    setActive(false)
  }, [status])

  return (
    <div className='max-w-[100vw] overscroll-none '>
      <TopBar active={active} setActive={setActive} />

      <div className="lg:fl ex relative min-h-screen max-w-5xl lg:max-w-max mx-auto p-4 md:p-6 lg:p-10">
        <Aside active={active} setActive={setActive} />

        <div className="hidden lg:block basis-48 shrink-0">
          <Aside lg />

        </div>
        {/* <div className="border-r border-accent basis-0 grow-0"></div> */}
        <div className="max-w-5xl self-st retch">
          <Outlet />
        </div>

      </div>
      {/* <ReactQueryDevtools /> */}
      <TanStackRouterDevtools position="bottom-right" />
    </div>
  )
}
