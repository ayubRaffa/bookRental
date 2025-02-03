import { UserRentingHistoryOptions } from "@/lib/Queries/userQueries"
import { updateUser } from "@/lib/user"
import { useQuery } from "@tanstack/react-query"
import { useRouteContext } from "@tanstack/react-router"
import { useEffect } from "react"
import { BiRefresh } from "react-icons/bi"
import { IoMdRefresh } from "react-icons/io"


//todo refresh book availability

const RefreshRentHistory = () => {
  const user = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]
    },
  })

  const { data, isFetching, refetch } = useQuery(UserRentingHistoryOptions(user.info))

  useEffect(() => {
    if (data)
      updateUser(user).overRideHistory(data)
  }, [data, user])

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