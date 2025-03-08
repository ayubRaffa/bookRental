import { queryOptions } from "@tanstack/react-query";
import { client, f } from "../hcClient";
import { USER } from "../../../../@types/types";
import { CACHES } from "../../../../utils/constants";

export const UserRentingStatsOptions = (userInfo?: USER["client"], auto?: boolean) => queryOptions({
  queryKey: ["UserRentingStats", userInfo?._id, userInfo?.rental_history],
  queryFn: () => f(() => client.api.auth.borrowInfo.stats.$get({})),
  enabled: !!userInfo?._id && !!auto,
  gcTime: CACHES.rentals,

})
export const UserRentingHistoryOptions = (userInfo?: USER["client"], auto?: boolean) => {
  return queryOptions({
    queryKey: ["UserRentingHistory", userInfo?._id],
    queryFn: () => f(() => client.api.auth.borrowInfo.history.$get({})),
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
    queryFn: () => f(() => client.api.auth.bookMarks.$get({})),
    enabled: !!userInfo?._id,
  })
}
