import * as React from 'react'

import { useQueryClient, useQueryErrorResetBoundary } from '@tanstack/react-query'
import { Link, useLocation, useNavigate, useRouteContext, useRouter } from '@tanstack/react-router'
import { GrPowerReset } from "react-icons/gr";
import { BiError, BiUser } from 'react-icons/bi';
import { newUserData } from '../../lib/user'
import Dialog from '../dialogs/Dialog';
import { SERVER_ERROR, USER } from '../../../../@types/types';
import { causes, minPlanFee } from '../../../../utils/constants';
import { IoPower } from 'react-icons/io5';
import { TiUserAddOutline } from "react-icons/ti";
import { MdOutlineCollectionsBookmark } from 'react-icons/md';
import { FiAlertTriangle } from 'react-icons/fi';
import { GiUpgrade } from 'react-icons/gi';
import { AddUserAdresses } from '../userAddress';
import { AddUserInfo } from '../AddUserInfo';
export function ErrorC({ error, reset, isInDialog }: { isInDialog?: boolean, user?: USER["client"], error: Error | SERVER_ERROR, reset?: () => void }) {
  const router = useRouter()
  const queryClient = useQueryClient()

  if (error instanceof Error) {
    return (
      <div className={"flex flex-col gap-4 items-center relative"}>
        <div className={"flex gap-2 items-center"}>
          <strong className={"err"}>
            {typeof error.message === "string" ? error.message : "an error occurred"}
          </strong>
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
        </div>
        <div className="absolute -bottom-14 flex flex-col [&_.btn]:focus-within:opacity-0 [&_.clairCache]:focus-within:flex [&.MdArrowBackIos]:focus-within:-rotate-90">
          <button className="btn flex items-center gap-3">
            <small>
              issue persist ?
            </small>
          </button>
          <button
            className="clairCache hidden underline underline-offset-4 items-center gap-2"
            onClick={async () => {
              queryClient.clear()
              localStorage.clear()
              sessionStorage.clear()
              window.location.reload()
            }}
          >
            <FiAlertTriangle className="stroke-red-600 size-7" />
            <span>
              clear all data and reload (as a last resort)
            </span>
          </button>
        </div>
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

  const Err = <div className={"flex gap-2 items-stretch py-6 justify-center"}>
    <em className={"err"}>
      {error?.status}
    </em>
    <div className="border-l bg-destructive"></div>
    <div className={"flex flex-col gap-2 items-stretch"}>
      <em>
        <strong className={"err"}>
          {typeof error.message === "string" ? error.message : "an error occurred"}
        </strong>
      </em>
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
              {error.cause === causes.not_signed_in
                ? (
                  <Link to={"/user/account"} state={{ __tempKey: "loggedIn" + location.pathname }}
                    className={"flex gap-2 items-center underline "}>
                    <small>sign in</small>
                    <BiUser />
                  </Link>
                )
                : error.cause === causes.not_sign_up
                  ? (
                    <button onClick={() => {
                      dispatch(old => newUserData(old).visitor())
                      navigate({ to: "/user/account", state: { __tempKey: "loggedIn" + location.pathname } })
                    }}
                      className={"flex gap-2 items-center underline "}>
                      <small>sign up</small>
                      <BiUser />
                    </button>
                  )
                  : error.cause === causes.unverified
                    ? (
                      <button onClick={() => {
                        dispatch(old => newUserData(old).verify(old.info!))
                        navigate({ to: "/user/account", state: { __tempKey: "loggedIn" + location.pathname } })
                      }}
                        className={"flex gap-2 items-center underline "}>
                        <small>sign up</small>
                        <BiUser />
                      </button>
                    )
                    : error.cause === causes.not_subscriber
                      ? <Link to={"/user/plans"} state={{ __tempKey: "inactiveSub" + location.pathname }}
                        className={"flex gap-2 items-center underline "}>
                        <small>
                          subscribe for only {minPlanFee}
                          <>.د.م </>
                        </small>
                        <TiUserAddOutline />
                      </Link>
                      // : error.cause === causes.subscription_inactive
                      //   ? <Link to={"/user/plans"} state={{ __tempKey: location.pathname }}
                      //     className={"flex gap-2 items-center underline "}>
                      //     <small>re-activate subscription</small>
                      //     <IoPower />
                      //   </Link>
                      : error.cause === causes.no_resource
                        ? <Link to={"/books/filter"} state={{ __tempKey: location.pathname }}
                          className={"flex gap-2 items-center underline "}>
                          <small>browse collection</small>
                          <MdOutlineCollectionsBookmark />
                        </Link>
                        : error.cause === causes.maxBookPMReached
                          ? <Link to={"/user/revisePlan"} state={{ __tempKey: "inactiveSub" + location.pathname }}
                            className={"flex gap-2 items-center underline "}>
                            <small>upgrade your plan to borrow more books</small>
                            <GiUpgrade />
                          </Link>
                          : error.cause === causes.no_address
                            ? <div>
                              you need to add an address
                              <AddUserAdresses />
                            </div>
                            : error.cause === causes.no_phone_number
                              ? <div>
                                your need to add phone number
                                <AddUserInfo fields={"phoneNum"} />
                              </div>
                              : <></>}
            </div>
          )
          : <></>}
      </div>
    </div>

  </div>

  if (error?.cause?.toString().startsWith('Jwt')) return (
    <Dialog show onClose={reset}>
      {error.cause
        ? (error.cause.toString().startsWith('JwtTokenExpired')
          ? <div className={"flex gap-3 flex-col py-2 px-4"}>
            <div className={"flex gap-2 items-center"}>
              <BiError className={"size-6 text-red-700"} />
              <span>an error occurred</span>
            </div>
            <em>
              <strong className={"err font-extrabold"}>
                session expired! please sign in again
              </strong>
            </em>
            <button onClick={() => {
              dispatch(old => newUserData(old).logout())
              navigate({ to: "/user/account", state: { __tempKey: "loggedIn" + location.pathname } })
            }}
              className={"flex gap-2 items-center underline "}>
              <small>sign in now</small>
              <BiUser />
            </button>
          </div>
          : error.cause.toString().startsWith('JwtTokenInvalid')
            ? <div className={"flex gap-6 flex-col py-2 px-4"}>
              <div className={"flex gap-2 items-center"}>
                <BiError className={"size-6 text-red-700"} />
                <span>an error occurred</span>
              </div>
              <em className={"err font-extrabold px-4 text-xl"}>
                you need to sign in first
              </em>
              <Link to={"/user/account"} state={{ __tempKey: "loggedIn" + location.pathname }}
                className={"flex gap-2 items-center underline "}>
                <small>sign in</small>
                <BiUser />
              </Link>
            </div> : <>

            </>)
        : Err}
    </Dialog>
  )

  if (error.cause === causes.subscription_inactive) return (
    <Dialog show onClose={reset}>
      <div className={"flex gap-6 flex-col py-2 px-4"}>
        <div className={"flex gap-2 items-center"}>
          <BiError className={"size-6 text-red-700"} />
          <span>an error occurred</span>
        </div>
        <em className={"err font-extrabold px-4 text-xl"}>
          {error.message}
        </em>
        <Link to={"/user/revisePlan"} state={{ __tempKey: "inactiveSub" + location.pathname }}
          className={"flex gap-2 items-center underline "}>
          <small>manage subscription</small>
          <GiUpgrade />
        </Link>
      </div>
    </Dialog>
  )

  return (
    <div className={"mx-auto"}>
      {Err}
    </div >
  )
}


