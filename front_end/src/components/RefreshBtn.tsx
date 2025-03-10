import { UserRentingHistoryOptions, } from "@/lib/Queries/userQueries"
import { newUserData } from "@/lib/user"
import { SubscriptionQueryFn, UserSubscriptionQueryFn } from "@/lib/userQueries/paymentsOptions"
import { useQuery, useSuspenseQuery } from "@tanstack/react-query"
import { useParams } from "@tanstack/react-router"
import { useRouteContext, } from "@tanstack/react-router"
import { useEffect, } from "react"
import { IoMdRefresh } from "react-icons/io"
import LoaderDiv from "./loadersMaterials/LoaderDiv"
import { ErrorC } from "./errs/ErrorC"

export const RefreshRentHistory = ({ autoRefresh, reRender }: { reRender: React.Dispatch<React.SetStateAction<boolean>>, autoRefresh?: boolean }) => {
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const rentsHistory = useQuery(UserRentingHistoryOptions(user.info, autoRefresh))


  useEffect(() => {
    if (rentsHistory.data)
      dispatch!((oldData) => newUserData(oldData).overRideHistory(rentsHistory.data))
    reRender(e => !e)
  }, [rentsHistory.data, dispatch, reRender])

  return (
    <div className={'flex justify-end'}>

      {
        rentsHistory.error
          ? (<ErrorC error={rentsHistory.error} reset={rentsHistory.refetch} />) : (
            <button onClick={() => {
              rentsHistory.refetch()
            }}
              disabled={rentsHistory.isFetching /* || rentStats.isFetching */}
              className={"flex gap-2 items-center underline underline-offset-2"}>
              <IoMdRefresh className={`${rentsHistory.isFetching /* || rentStats.isFetching */ ? "animate-spin" : ""} size-5`} />
              <small>
                refresh
              </small>
            </button>
          )}
    </div>
  )
}

// export function RefreshSubscription({ setReRender }: { setReRender: React.Dispatch<React.SetStateAction<boolean>> }) {
//   const [user, dispatch] = useRouteContext({
//     from: '__root__', select(search) {
//       return search.userState
//     },
//   })
//   const subscription = useQuery(SubscriptionQueryFn({ subscription_id: user.info?.subscription?._id }))

//   useEffect(() => {
//     dispatch!(old => newUserData(old).info("subscription", subscription.data))
//     setReRender(e => !e)
//   }, [dispatch, setReRender, subscription.data])

//   return (
//     <div className={'flex justify-end'}>
//       <button onClick={() => {
//         subscription.refetch()
//       }}
//         disabled={subscription.isFetching /* || rentStats.isFetching */}
//         className={"flex gap-2 items-center underline underline-offset-2"}>
//         <IoMdRefresh className={`${subscription.isFetching /* || rentStats.isFetching */ ? "animate-spin" : ""} size-5`} />
//         <small>
//           refresh
//         </small>
//       </button>
//     </div>
//   )
// }

export const RefreshSubscription = ({ setReRender, autoRefresh }: { autoRefresh?: boolean, setReRender: React.Dispatch<React.SetStateAction<boolean>> }) => {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  console.log("🚀 ~ C ~ user:", user)
  // const { __tempKey } = useLocation().state //todo
  // const { sub_id } = useParams({ from: "/user/_user/billing/success/$sub_id" })
  const { data, refetch, isFetching, error } = useQuery(UserSubscriptionQueryFn(autoRefresh))

  useEffect(() => {
    if (data)
      dispatch!(old => newUserData(old).info("subscription", data))
    setReRender(e => !e)

  }, [data, dispatch, setReRender])

  return (
    <div className={'flex justify-end'}>

      {
        error
          ? (<ErrorC error={error} reset={refetch} />) : (
            <button onClick={() => {
              refetch()
            }}
              disabled={isFetching /* || rentStats.isFetching */}
              className={"flex gap-2 items-center underline underline-offset-2"}>
              <IoMdRefresh className={`${isFetching /* || rentStats.isFetching */ ? "animate-spin" : ""} size-5`} />
              <small>
                refresh
              </small>
            </button>
          )}
    </div>
  )
}