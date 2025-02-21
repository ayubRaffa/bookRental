import { queryOptions } from "@tanstack/react-query";
import { client, f } from "../hcClient";


export const UserPlanSubscriptionFn = ({ payPal_plan_id, token }: { payPal_plan_id: string, token: string }) =>
  f(async () => await client.api.auth.subscriptions.create.$put({
    json: { payPal_plan_id },
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
export const pauseSubscriptionFn = ({ token }: { token?: string }) =>
  f(async () => await client.api.auth.subscriptions.pause.$patch({
    json: {},
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))
export const ReactivateSubscriptionFn = ({ token }: { token?: string }) =>
  f(async () => await client.api.auth.subscriptions.reactivate.$post({
    json: {},
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))

export const UserPlanReviseFn = ({ new_plan_id, subscription_id, token }: { subscription_id: string, new_plan_id: string, token: string }) =>
  f(async () => await client.api.auth.subscriptions.revise.$post({
    json: { new_plan_id, subscription_id },
  },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  ))

export const SubscriptionQueryFn = ({ subscription_id, token }: { subscription_id: string, token?: string }) =>
  queryOptions({
    queryKey: ['Subscription', subscription_id],
    queryFn: () => f(async () => await client.api.auth.subscriptions[":subscription_id"].$get({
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



