import * as React from 'react'

import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { Link, useLocation, useMatch, useNavigate, useRouteContext, useRouter } from '@tanstack/react-router'
import { GrPowerReset } from "react-icons/gr";
import { BiError, BiUser } from 'react-icons/bi';
import { updateUser } from '../../lib/user'
import Dialog from '../dialogs/Dialog';
import { SERVER_ERROR, USER } from '../../../../types';
import { causes, minPlanFee } from '../../../../utils/constants';
import { IoPower } from 'react-icons/io5';
import { TiUserAddOutline } from "react-icons/ti";
import { MdOutlineCollectionsBookmark } from 'react-icons/md';
export function ErrorC({ error, reset }: { user?: USER["client"], error: Error | SERVER_ERROR, reset?: () => void }) {
  const router = useRouter()

  if (error instanceof Error) {
    return (
      <div className={"flex gap-4 items-center"}>
        <strong className={"err"}>
          {typeof error.message === "string" ? error.message : "an error occurred"}
        </strong>
        <button onClick={() => {
          window.location.reload()
        }}>
          <span className={"underline "}>
            refresh Page
          </span>
        </button>
      </div>
    )
  }
  const queryErrorResetBoundary = useQueryErrorResetBoundary()

  const dispatch = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[1]!
    },
  })
  console.log('error.cause', error.cause)
  React.useEffect(() => {
    queryErrorResetBoundary.reset()
  }, [queryErrorResetBoundary])

  const location = useLocation()
  const navigate = useNavigate()

  return (
    <div className={"mx-auto"}>

      {/* <ErrorComponent error={error} /> */}
      <div className={"flex gap-2 items-stretch py-6"}>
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
                if (reset) reset()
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
                  {error.cause === "not_signed_in"
                    ? (
                      <Link to={"/user/account"} state={{ __tempKey: location.pathname }}
                        className={"flex gap-2 items-center underline "}>
                        <small>sign in</small>
                        <BiUser />
                      </Link>
                    )
                    : error.cause === "not_sign_up"
                      ? (
                        <button onClick={() => {
                          dispatch(old => updateUser(old).visitor())
                          navigate({ to: "/user/account", state: { __tempKey: location.pathname } })
                        }}
                          className={"flex gap-2 items-center underline "}>
                          <small>sign up</small>
                          <BiUser />
                        </button>
                      )
                      : error.cause === "unverified"
                        ? (
                          <button onClick={() => {
                            dispatch(old => updateUser(old).verify(old.info!))
                            navigate({ to: "/user/account", state: { __tempKey: location.pathname } })
                          }}
                            className={"flex gap-2 items-center underline "}>
                            <small>sign up</small>
                            <BiUser />
                          </button>
                        )
                        : error.cause.toString().startsWith('JwtTokenExpired') ? <>
                          <Dialog show  >
                            <div className={"flex gap-3 flex-col "}>
                              <BiError />
                              <p className={"err font-extrabold"}>
                                session expired sign in again
                              </p>
                              <button onClick={() => {
                                dispatch(old => updateUser(old).logout())
                                navigate({ to: "/user/account", state: { __tempKey: location.pathname } })
                              }}
                                className={"flex gap-2 items-center underline "}>
                                <small>sign in</small>
                                <BiUser />
                              </button>
                            </div>
                          </Dialog>
                        </> : error.cause === causes.not_subscriber
                          ? <Link to={"/user/plans"} state={{ __tempKey: location.pathname }}
                            className={"flex gap-2 items-center underline "}>
                            <small>
                              subscribe for only {minPlanFee}
                              <>.د.م </>
                            </small>
                            <TiUserAddOutline />
                          </Link>
                          : error.cause === causes.subscription_inactive
                            ? <Link to={"/user/plans"} state={{ __tempKey: location.pathname }}
                              className={"flex gap-2 items-center underline "}>
                              <small>re-activate subscription</small>
                              <IoPower />
                            </Link>
                            : error.cause === causes.no_resource
                              ? <Link to={"/books/filter"} state={{ __tempKey: location.pathname }}
                                className={"flex gap-2 items-center underline "}>
                                <small>browse collection</small>
                                <MdOutlineCollectionsBookmark />
                              </Link>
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

