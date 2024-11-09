import {
  ErrorComponent,
  Link,
  Outlet,
  createRootRouteWithContext,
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

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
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

  useEffect(() => {
    setActive(false)
  }, [status])




  /*  const listener = useCallback(() => {
     if (window.matchMedia('(max-width: 767px)').matches) { setBottom('100%') } else { setBottom('0px') }
   }, [])
   useEffect(() => {
     window.addEventListener('resize', listener)
     return () => {
       window.removeEventListener('resize', listener)
     }
   }, [listener]) */


  return (
    <>
      <nav className="p-3 flex gap-4 text-lg bg-accent items-center min-h-full max-w-full">

        <button
          type="button"
          onClick={() => {
            setActive(e => !e)
          }}
          className=""
        >
          {active
            ? <FaTimes className="text-3xl" />
            : <FaBars className=" text-3xl text-black" />}
        </button>
        <input type="text" placeholder='jdsfk skdfjkds' />
        <FaBook />


      </nav>
      <hr />
      <div className="relative min-h-screen">
        <Aside active={active} setActive={setActive} />

        <Outlet />
      </div>
      {/* <ReactQueryDevtools /> */}
      <TanStackRouterDevtools position="bottom-right" />
    </>
  )
}
