import { queryOptions } from "@tanstack/react-query";
import { client, f } from "../hcClient";
import { USER } from "../../../../types";
import { CACHES } from "../../../../utils/constants";

export const UserRentingStatsOptions = (userInfo?: USER["client"], auto?: boolean) => queryOptions({
  queryKey: ["UserRentingStats", userInfo?._id, userInfo?.rental_history],
  queryFn: () => f(async () => await client.api.auth.subscriber.rentals.borrower_stats.$get({},
    {
      headers: {
        authorization: `Bearer ${userInfo?.token}`
      }
    }
  )),
  enabled: !!userInfo?._id && !!auto,
  gcTime: CACHES.rentals,

})
export const UserRentingHistoryOptions = (userInfo?: USER["client"], auto?: boolean) => {
  return queryOptions({
    queryKey: ["UserRentingHistory", userInfo?._id],
    queryFn: () => f(async () => await client.api.auth.subscriber.rentals.borrowing_history.$get({},
      {
        headers: {
          authorization: `Bearer ${userInfo?.token}`
        }
      }
    )),
    refetchOnWindowFocus: "always",
    refetchOnReconnect: "always",
    refetchOnMount: "always",
    enabled: !!userInfo?._id && !!auto,
    staleTime: CACHES.rentals
  })
}
export const UserBookMarksOptions = (userInfo?: USER["client"]) => {
  return queryOptions({
    queryKey: ["UserBookMarks", userInfo?._id, userInfo?.bookMarks],
    queryFn: () => f(async () => await client.api.auth.bookMarks.$get({},
      {
        headers: {
          authorization: `Bearer ${userInfo?.token}`
        }
      }
    )),
    enabled: !!userInfo?._id,
  })
}
