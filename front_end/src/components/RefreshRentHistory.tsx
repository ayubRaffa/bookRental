import { UserRentingHistoryOptions } from "@/lib/Queries/userQueries"
import { newUserData } from "@/lib/user"
import { useQuery } from "@tanstack/react-query"
import { useRouteContext } from "@tanstack/react-router"
import { useEffect } from "react"
import { IoMdRefresh } from "react-icons/io"


const RefreshRentHistory = ({ autoRefresh }: { autoRefresh?: boolean }) => {
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const { data, isFetching, refetch } = useQuery(UserRentingHistoryOptions(user.info, autoRefresh))
  // console.log("🚀 ~ RefreshRentHistory ~ data:", data)

  useEffect(() => {
    if (data)
      dispatch!((oldData) => newUserData(oldData).overRideHistory(data))
  }, [data, dispatch])

  return (
    <button onClick={() => {
      refetch()
    }}
      disabled={isFetching}
      className={"flex gap-2 items-center underline underline-offset-2"}>
      <IoMdRefresh className={`${isFetching ? "animate-spin" : ""} size-5`} />
      <small>
        refresh
      </small>
    </button>
  )
}

export default RefreshRentHistory