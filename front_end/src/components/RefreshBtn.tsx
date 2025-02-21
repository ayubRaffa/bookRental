import { UserRentingHistoryOptions, } from "@/lib/Queries/userQueries"
import { newUserData } from "@/lib/user"
import { SubscriptionQueryFn } from "@/lib/userQueries/paymentsOptions"
import { useQuery } from "@tanstack/react-query"
import { useRouteContext, } from "@tanstack/react-router"
import { useEffect, } from "react"
import { IoMdRefresh } from "react-icons/io"

export const RefreshRentHistory = ({ autoRefresh, reRender }: { reRender: React.Dispatch<React.SetStateAction<boolean>>, autoRefresh?: boolean }) => {
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  // const router = useRouter()
  const rentsHistory = useQuery(UserRentingHistoryOptions(user.info, autoRefresh))
  // const rentStats = useQuery(UserRentingStatsOptions(user.info, autoRefresh))
  // console.log("🚀 ~ RefreshRentHistory ~ rentStats:", rentStats.data)
  // console.log("🚀 ~ RefreshRentHistory ~ data:", data)

  // const activePlan = useMemo(() => plans.find(e => e.payPal_plan_id === user.info?.subscription?.payPal_plan_id), [user.info?.subscription?.payPal_plan_id])


  useEffect(() => {
    if (rentsHistory.data)
      dispatch!((oldData) => newUserData(oldData).overRideHistory(rentsHistory.data))
    // if (rentStats.data) {
    //   dispatch!((oldData) => newUserData(oldData).RentsStats({
    //     concurrentRentes:  activePlan ? activePlan.max_concurrent_books - rentStats.data.concurrentRentes : 0,
    //     rentsInPeriod:  activePlan ? activePlan.max_books_per_month - rentStats.data.rentsInPeriod : 0
    //   }))
    // }
    // router.invalidate()
    reRender(e => !e)

    // console.log("🚀 ~ useEffect ~ rentsHistory.data:", rentsHistory.data)

  }, [rentsHistory.data, dispatch, reRender])

  return (
    <button onClick={() => {
      rentsHistory.refetch()
      // rentStats.refetch()
    }}
      disabled={rentsHistory.isFetching /* || rentStats.isFetching */}
      className={"flex gap-2 items-center underline underline-offset-2"}>
      <IoMdRefresh className={`${rentsHistory.isFetching /* || rentStats.isFetching */ ? "animate-spin" : ""} size-5`} />
      <small>
        refresh
      </small>
    </button>
  )
}

export function RefreshSubscription({ setReRender }: { setReRender: React.Dispatch<React.SetStateAction<boolean>> }) {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  const subscription = useQuery(SubscriptionQueryFn({ subscription_id: user.info?.subscription?._id, token: user.info?.token }))

  useEffect(() => {
    dispatch!(old => newUserData(old).info("subscription", subscription.data))
    setReRender(e => !e)

  }, [dispatch, subscription.data])
  return (
    <button onClick={() => {
      subscription.refetch()
      // rentStats.refetch()
    }}
      disabled={subscription.isFetching /* || rentStats.isFetching */}
      className={"flex gap-2 items-center underline underline-offset-2"}>
      <IoMdRefresh className={`${subscription.isFetching /* || rentStats.isFetching */ ? "animate-spin" : ""} size-5`} />
      <small>
        refresh
      </small>
    </button>
  )
}