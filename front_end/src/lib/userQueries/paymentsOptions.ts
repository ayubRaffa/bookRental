import { queryOptions } from "@tanstack/react-query";
import { client, f } from "../hcClient";


export const UserPlanSubscriptionFn = ({ payPal_plan_id }: { payPal_plan_id: string }) =>
  f(() => client.api.auth.subscriptions.create.$put({
    json: { payPal_plan_id },
  }
  ))
export const pauseSubscriptionFn = (subscription_id: string) => f(() => client.api.auth.subscriptions.pause.$patch({
  json: { subscription_id },
}
))
export const ReactivateSubscriptionFn = (subscription_id: string) => f(() => client.api.auth.subscriptions.reactivate.$post({
  json: { subscription_id },
}
))

export const UserPlanReviseFn = ({ new_plan_id, subscription_id }: { subscription_id: string, new_plan_id: string }) =>
  f(() => client.api.auth.subscriptions.revise.$post({
    json: { new_plan_id, subscription_id },
  }
  ))

export const SubscriptionQueryFn = ({ subscription_id, }: { subscription_id: string }) =>
  queryOptions({
    queryKey: ['Subscription', subscription_id],
    queryFn: () => f(() => client.api.auth.subscriptions[":subscription_id"].$get({
      param: { subscription_id },
    }
    )),
    enabled: !!subscription_id
  })
export const UserSubscriptionQueryFn = (auto?: boolean) =>
  queryOptions({
    queryKey: ['user_Subscription'],
    queryFn: () => f(() => client.api.auth.subscriptions.user_subscription.$get({
      param: {},
    }
    )),
    enabled: !!auto
  })



