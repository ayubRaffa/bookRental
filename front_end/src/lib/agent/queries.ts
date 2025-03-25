import { queryOptions } from "@tanstack/react-query";
import { client, f } from "../hcClient";

export const RentsQuery = queryOptions({
  queryKey: ['agent', "rents"],
  queryFn: () => f(() => client.api.auth.agent.rents.$get()),
  refetchOnWindowFocus: "always",
  refetchOnReconnect: "always",
  refetchOnMount: "always",
})
