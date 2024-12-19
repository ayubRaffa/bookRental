import * as React from 'react'

import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { ErrorComponentProps, Link, useRouteContext, useRouter } from '@tanstack/react-router'
import { GrPowerReset } from "react-icons/gr";
import { BiTagAlt, BiUser } from 'react-icons/bi';
import { userInfo } from '../../lib/user'
export function ErrorC({ error, user }: { user?: userInfo, error: ErrorComponentProps["error"] | RequestsError }) {
  const router = useRouter()

  if (!error?.status) {
    return (
      <strong className={"err"}>
        {typeof error.message === "string" ? error.message : "an error occurred"}
      </strong>
    )
  }
  const queryErrorResetBoundary = useQueryErrorResetBoundary()

  const dispatch = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[1]!
    },
  })

  React.useEffect(() => {
    queryErrorResetBoundary.reset()
  }, [queryErrorResetBoundary])

  return (
    <div className={"mx-auto"}>

      {/* <ErrorComponent error={error} /> */}
      <div className={"flex gap-2 items-stretch py-8"}>
        <em className={"err"}>
          {error?.status}
        </em>
        <div className="border-l bg-destructive"></div>
        <div className={"flex flex-col gap-2 items-stretch"}>
          <strong className={"err"}>
            {typeof error.message === "string" ? error.message : "an error occurred"}
          </strong>
          <div className={"flex gap-2 justify-between items-center"}>
            <button
              className='underline flex gap-2 items-center'
              onClick={() => {
                router.invalidate()
              }}
            >
              <small>
                retry again
              </small>
              <GrPowerReset />
            </button>
            {error?.cause
              ? (
                <div>
                  {error.cause === "sign_in"
                    ? (
                      <Link to={"/user/account"}
                        className={"flex gap-2 items-center underline "}>
                        <small>sign in</small>
                        <BiUser />
                      </Link>
                    )
                    : <></>}
                </div>
              )
              : <></>}
          </div>
        </div>
      </div>
    </div >
  )
}


export interface RequestsError {
  message: string;
  name: string;
  stack?: string | undefined;
  cause?: unknown;
  status: number
}