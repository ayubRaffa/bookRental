import { queryOptions } from "@tanstack/react-query";
import { client, fetch } from "../hcClient";


export const UserSubscriptionMutationFn = ({ plan_id, token }: { plan_id: string, token: string }) =>
  fetch(async () => await client.api.auth.subscriptions.create.$post({
    json: { plan_id },
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))

export const SubscriptionQueryFn = ({ subscription_id, token }: { subscription_id: string, token: string }) =>
  queryOptions({
    queryKey: ['Subscription', subscription_id],
    queryFn: () => fetch(async () => await client.api.auth.subscriptions.subscription[":subscription_id"].$get({
      param: { subscription_id },
    },
      {
        headers: {
          authorization: `Bearer ${token}`
        }
      }
    )),
    enabled: !!subscription_id
  })



