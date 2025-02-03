import { queryOptions } from "@tanstack/react-query";
import { client, f } from "../hcClient";
import { USER } from "../../../../types";
import { CACHES } from "../../../../utils/constants";

export const UserRentingStatsOptions = (userInfo?: USER["client"]) => queryOptions({
  queryKey: ["UserRentingStats", userInfo?._id, userInfo?.rental_history],
  queryFn: () => f(async () => await client.api.auth.subscriber.rentals.borrower_stats.$get({},
    {
      headers: {
        authorization: `Bearer ${userInfo?.token}`
      }
    }
  )),
  enabled: !!userInfo?._id,
  gcTime: CACHES.rentals,

})
export const UserRentingHistoryOptions = (userInfo?: USER["client"]) => queryOptions({
  queryKey: ["UserRentingHistory", userInfo?._id],
  queryFn: () => f(async () => await client.api.auth.subscriber.rentals.borrowing_history.$get({},
    {
      headers: {
        authorization: `Bearer ${userInfo?.token}`
      }
    }
  )),
  refetchOnWindowFocus: true,
  refetchOnReconnect: true,
  refetchOnMount: true,
  enabled: !!userInfo?._id,
  gcTime: CACHES.rentals
})
