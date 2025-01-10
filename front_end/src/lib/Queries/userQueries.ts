import { queryOptions } from "@tanstack/react-query";
import { client, fetch } from "../hcClient";
import { USER } from "../../../../types";
import { CACHES } from "../../../../utils/constants";

export const UserRentingStatsOptions = ({ userInfo }: { userInfo?: USER["client"] }) => queryOptions({
  queryKey: ["UserRentingStats", userInfo?._id, userInfo?.rental_history],
  queryFn: () => fetch(async () => await client.api.auth.subscriber.rentals.reader_stats.$get({},
    {
      headers: {
        authorization: `Bearer ${userInfo?.token}`
      }
    }
  )),
  enabled: !!userInfo?._id,
  gcTime: CACHES.staleTime
})
