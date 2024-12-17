import * as React from 'react'

import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { ErrorComponentProps, useRouter } from '@tanstack/react-router'
import { GrPowerReset } from "react-icons/gr";
export function ErrorC({ error }: { error: ErrorComponentProps["error"] | RequestsError }) {
  const router = useRouter()

  if (!error?.status) {
    return (
      <strong className={"err"}>
        {typeof error.message === "string" ? error.message : "an error occurred"}
      </strong>
    )
  }
  const queryErrorResetBoundary = useQueryErrorResetBoundary()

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
        <div className={"flex flex-col gap-2 items-start"}>
          <strong className={"err"}>
            {typeof error.message === "string" ? error.message : "an error occurred"}
          </strong>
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