import { queryOptions } from "@tanstack/react-query";
import { client, f } from "../hcClient";


export const RentsQuery = (rent_id?: string) => queryOptions({
  queryKey: ['agent', "rents", rent_id],
  queryFn: () => f(() => client.api.auth.agent.rents[":rent_id"].$get({
    param: { rent_id }
  })),
  refetchOnWindowFocus: "always",
  refetchOnReconnect: "always",
  refetchOnMount: "always",
})
