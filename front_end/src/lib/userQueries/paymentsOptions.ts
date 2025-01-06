import { queryOptions } from "@tanstack/react-query";
import { client, fetch } from "../hcClient";


export const UserPlanSubscriptionFn = ({ payPal_plan_id, token }: { payPal_plan_id: string, token: string }) =>
  fetch(async () => await client.api.auth.subscriptions.create.$post({
    json: { payPal_plan_id },
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))

export const UserPlanReviseFn = ({ new_plan_id, subscription_id, token }: { subscription_id: string, new_plan_id: string, token: string }) =>
  fetch(async () => await client.api.auth.subscriptions.revise.$post({
    json: { new_plan_id, subscription_id },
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
    queryFn: () => fetch(async () => await client.api.auth.subscriptions[":subscription_id"].$get({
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



