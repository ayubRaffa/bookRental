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
import { LeftAside } from '../ui/Aside';
import { TopNavBar } from '../ui/Navbar';
import { user, useUser } from '@/lib/user';
import { Page } from '@/components/Page';
import { CiAlignRight } from 'react-icons/ci';
import { plansInfo } from '../../../utils/constants';
// import Navbar from '@/ui/Navbar';
// import { useUser } from '@/lib/user';

export interface Context {
  queryClient: QueryClient,
  userState: ReturnType<typeof useUser> | [typeof user, undefined],

}

export const Route = createRootRouteWithContext<Context>()({
  component: RootComponent,
  loader(ctx) {
    return ctx.context.userState
  },
})

function RootComponent() {

  const { status } = useRouterState()
  const [LeftActive, setLeftActive] = useState(false)
  const [RightActive, setRightActive] = useState(false)

  useEffect(() => {
    setLeftActive(false)
    setRightActive(false)
  }, [status])

  return (
    <div className='max-w-[100vw] overscroll-none '>
      <TopNavBar active={LeftActive} setActive={setLeftActive} />

      <div className="relative max-w-5xl mx-auto p-4 md:p-6 lg:p-10">
        <LeftAside active={LeftActive} setActive={setLeftActive} />
        {/* <RightAside active={RightActive} setActive={setRightActive} /> */}

        <div className="hidden lg:block basis-48 shrink-0">
          <LeftAside lg />
        </div>

        {/* <div className="hidden lg:block basis-48 shrink-0">
          <RightAside lg />
        </div> */}

        {/* <a href="https://accounts.google.com/o/oauth2/v2/auth?response_type=code&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fapi%2Fsocial_login%2Fgoogle&client_id=541921346196-2senba0i2p2tjak2i74qppbp4alkk4m4.apps.googleusercontent.com&include_granted_scopes=true&scope=email+profile+openid&state=8lsyaeihnv-5vnptia37ov-pflqzcf6t59">qsdfqsdfqsdfqsdfqs</a> */}
        <Page>
          <Outlet />
        </Page>

      </div>
      {/* <button onClick={() => {
        setRightActive(true)
      }} className={"lg:hidden fixed z-[140] bottom-5 left-5 rounded-full bg-white p-2"}>
        <CiAlignRight className={"size-8 fill-accent"} />
      </button> */}
      {/* <ReactQueryDevtools /> */}
      {/* <TanStackRouterDevtools position="bottom-right" /> */}
    </div>
  )
}
