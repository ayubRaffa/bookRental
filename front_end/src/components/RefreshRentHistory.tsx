import { UserRentingHistoryOptions } from "@/lib/Queries/userQueries"
import { newUserData } from "@/lib/user"
import { useQuery } from "@tanstack/react-query"
import { useRouteContext } from "@tanstack/react-router"
import { useEffect } from "react"
import { BiRefresh } from "react-icons/bi"
import { IoMdRefresh } from "react-icons/io"


//todo refresh book availability

const RefreshRentHistory = () => {
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  console.log("🚀 ~ RefreshRentHistory ~ user:", user.info?.rental_history)

  const { data, isFetching, refetch } = useQuery(UserRentingHistoryOptions(user.info))
  console.log("🚀 ~ RefreshRentHistory ~ data:", data)

  useEffect(() => {
    if (data)
      dispatch!((oldData) => newUserData(oldData).overRideHistory(data))
  }, [data, dispatch])

  return (
    <button onClick={() => {
      refetch()
    }}
      disabled={isFetching}
      className={"flex gap-2 items-center"}>
      <IoMdRefresh className={`${isFetching ? "animate-spin" : ""}`} />
      <small>
        refresh
      </small>
    </button>
  )
}

export default RefreshRentHistory