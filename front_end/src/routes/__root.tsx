import {
  ErrorComponent,
  Link,
  Outlet,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClient } from '@tanstack/react-query'
import { LuLoader } from "react-icons/lu";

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
  return (
    <>
      <div className="p-2 flex gap-2 text-lg">
        <Link
          to="/"
          activeProps={{
            className: 'font-bold',
          }}
          activeOptions={{ exact: true }}
        >
          Home
        </Link>{' '}
        {/* <Link
          to="/posts"
          activeProps={{
            className: 'font-bold',
          }}
        >
          Posts
        </Link>{' '} */}
        {/* <Link
          to="/layout-a"
          activeProps={{
            className: 'font-bold',
          }}
        >
          Layout
        </Link>{' '} */}

      </div>
      <hr />
      <Outlet />
      {/* <ReactQueryDevtools /> */}
      <TanStackRouterDevtools position="bottom-right" />
    </>
  )
}
