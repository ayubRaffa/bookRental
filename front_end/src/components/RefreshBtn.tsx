import { UserRentingHistoryOptions, } from "@/lib/Queries/userQueries"
import { newUserData } from "@/lib/user"
import { UserSubscriptionQueryFn } from "@/lib/userQueries/paymentsOptions"
import { useQuery } from "@tanstack/react-query"
import { useRouteContext, } from "@tanstack/react-router"
import { useEffect, } from "react"
import { Trans } from "react-i18next"
import { IoMdRefresh } from "react-icons/io"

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
      <button onClick={() => {
        rentsHistory.refetch()
      }}
        disabled={rentsHistory.isFetching}
        className={"flex gap-2 items-center underline underline-offset-2"}>
        <IoMdRefresh className={`${rentsHistory.isFetching ? "animate-spin" : ""} size-5`} />
        <small>
          refresh
        </small>
      </button>
    </div>
  )
}


export const RefreshSubscription = ({ setReRender, auto }: { auto?: boolean, setReRender: React.Dispatch<React.SetStateAction<boolean>> }) => {
  const [, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })

  const { data, refetch, isFetching } = useQuery(UserSubscriptionQueryFn(auto))

  useEffect(() => {
    if (data)
      dispatch!(old => newUserData(old).info("subscription", data))
    setReRender(e => !e)

  }, [data, dispatch, setReRender])


  return (
    <div className={'flex justify-end'}>
      <button onClick={() => {
        refetch()
      }}
        disabled={isFetching}
        className={"flex gap-2 items-center underline underline-offset-2"}>
        <IoMdRefresh className={`${isFetching ? "animate-spin" : ""} size-5`} />
        <small>
          <Trans i18nKey="refresh">refresh</Trans>
        </small>
      </button>
    </div>
  )
}