import Pending from '@/components/pending'
import { newUserData } from '@/lib/user'
import { SubscriptionQueryFn } from '@/lib/userQueries/paymentsOptions'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useLocation, useNavigate, useParams, useRouteContext, useRouter, useSearch } from '@tanstack/react-router'
import { useEffect, useMemo } from 'react'
import { SiBookstack, SiProcesswire } from 'react-icons/si'
import { GrPowerReset } from 'react-icons/gr'
import { GiFireworkRocket, GiProcessor } from 'react-icons/gi'
import { MdCelebration, MdOutlineCollectionsBookmark } from 'react-icons/md'
import { z } from 'zod'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { IoSettingsOutline } from 'react-icons/io5'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { plans } from '../../../../utils/constants'

export const Route = createFileRoute('/user/_user/billing/success/$sub_id')({
  component: C,
  validateSearch: zodSearchValidator(z.object({
    operation: z.enum(["create", "revise"])
  })),

  loaderDeps({ search }) {
    return { search }
  },
  pendingComponent() {
    return (
      <div>
        <Pending label={"processing request..."} />
      </div>
    )
  },
  loader({ context: { queryClient, userState }, params }) {
    // console.log('first', userState[0])
    return queryClient.ensureQueryData(
      SubscriptionQueryFn({
        subscription_id: params.sub_id,
      }),
    )
  },
})

function C() {
  // const navigate = useNavigate()
  const { operation } = useSearch({
    from: "/user/_user/billing/success/$sub_id",
  })
  console.log("🚀 ~ C ~ operation:", operation)
  const router = useRouter()
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  console.log("🚀 ~ C ~ user:", user)
  const { __tempKey } = useLocation().state //todo
  const { sub_id } = useParams({ from: "/user/_user/billing/success/$sub_id" })
  const { data, refetch, isPending } = useSuspenseQuery(SubscriptionQueryFn({ subscription_id: sub_id }))

  useEffect(() => {
    if (data)
      dispatch!(old => newUserData(old).info("subscription", data))
  }, [data, dispatch])

  const chosenPlan = useMemo(() => (plans.find((e) => (e.payPal_plan_id === user.info?.subscription?.payPal_plan_id))), [user])


  return (
    <div>
      {user.info?.subscription?.status === "ACTIVE"
        ? (
          <div className={"flex flex-col gap-10"}>
            <div>
              <h3 className={"flex items-center gap-2 "}>
                congratulations!<MdCelebration className={"fill-accent text-4xl"} />
              </h3>
              <span>
                subscription was successfully registered
              </span>
              {operation === "create"
                ? <p className={"py-6"}>
                  thank you for Subscribing to our service
                  (<p className={"px-2 inline-block"}>
                    <em>{chosenPlan?.label}</em>
                    <small>/{chosenPlan?.period}</small>
                  </p>)
                  we're thrilled to have you onboard. Enjoy exploring our collection of books.
                  if you have any question, feel free to reach out to us.
                </p>
                : <p className={"py-6"}>
                  your subscription has been successfully upgraded/downgraded to the your chosen plan
                  you can now enjoy all the features of this plan
                </p>}

              <small>
                happy reading!
                <br />
              </small>
            </div>
            <div className={"mt-6 text-accent flex gap-4 items-center justify-between"}>
              {/* //todo plan_id*/}
              {/* <Link
                to={"/user/plans/$plan_id"}
                params={{ plan_id: user.info?.subscription.plan_id }}
                className={"flex gap-2 items-center underline"}>
                <span>
                  explore benefits
                </span>
                <SiBookstack className={"text-accent"} />
              </Link> */}
              {__tempKey ? (
                <Link
                  to={__tempKey}
                  className={"flex gap-2 items-center underline "}>
                  <span>back from where i came</span>
                  <GrPowerReset />
                </Link>
              ) : <></>}
              <Link
                to={"/books/filter"}
                className={"flex gap-2 items-center underline "}>
                <small>browse collection</small>
                <MdOutlineCollectionsBookmark />
              </Link>
            </div>
          </div>
        )
        : user.info?.subscription?.status === "APPROVAL_PENDING"
          ? (
            <div className={"flex flex-col gap-6 "}>
              <div className={"flex items-center gap-2"}>
                <IoSettingsOutline className={"size-6 animate-spin"} />
                <h3>subscription is being processed!</h3>
              </div>
              <p >
                your subscription is currently being processed and is awaiting approval.
              </p>
              <div className={"flex items-center gap-2"}>
                <p >
                  please retry after a couple of seconds
                </p>
                <button
                  disabled={isPending}
                  className={"underline underline-offset-2 self-start"}
                  onClick={() => {
                    refetch()
                  }}>
                  {isPending ? (
                    <LoaderDiv loader={"dots"} />
                  ) :
                    <em>
                      <strong>
                        retry now!
                      </strong>
                    </em>}

                </button>
              </div>
            </div>
          )
          : <></>}
    </div>
  )
}
