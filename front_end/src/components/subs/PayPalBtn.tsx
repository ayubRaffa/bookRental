import { ErrorC } from "@/components/errs/ErrorC"
import { UserPlanReviseFn, UserPlanSubscriptionFn } from "@/lib/userQueries/paymentsOptions"
import { polices } from "@/utils/policis"
import { PayPalButtons } from "@paypal/react-paypal-js"
import { useLocation, useNavigate, useRouteContext } from "@tanstack/react-router"
import { t } from "i18next"
import { useState } from "react"

export function PayPal({ payPal_plan_id }: { payPal_plan_id: string }) {
  const navigate = useNavigate()

  const { __tempKey } = useLocation().state

  const [user] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })


  const [error, setError] = useState<Error>()


  if (user.info?.subscription) return (
    <>
      <div className="flex items-center gap-3 mb-12">
        <em className={"err self-start text-sm"}>
          {
            t('note')
          }
        </em>
        <small>:</small>
        <div className={""}>
          {polices.subscribe.map((p, i) => (
            <span className={"text-sm"} key={`polices.subscribe.${i}`}>
              {p}
            </span>
          ))}
        </div>
      </div>
      <div className={"max-w-md mx-auto my-4"}>
        <PayPalButtons

          createSubscription={async () => {
            try {
              const { subscription_id } = await UserPlanReviseFn({
                new_plan_id: payPal_plan_id,
                subscription_id: user.info!.subscription!.payPal_subscription_id,
              })
              return subscription_id
            } catch (error) {
              setError(error as Error)
              return ''
            }
          }}
          onApprove={async (subscription) => {
            // console.log("🚀 ~ onApprove={ ~ subscription:", subscription)
            navigate({
              to: "/user/billing/success/$sub_id",
              search: { operation: "revise" },
              params: { sub_id: subscription.subscriptionID! },
              state: { __tempKey }
            })
          }}
          className={"z-0"}
          style={{
            disableMaxWidth: false,
            shape: 'pill',
            color: 'silver',
            layout: 'vertical',
            label: 'subscribe'
          }} />
        {error && <ErrorC error={error} />}
      </div>
    </>
  )
  return (
    <div className={"max-w-md mx-auto my-4"}>
      <PayPalButtons

        createSubscription={async () => {
          try {
            const { payPal_subscription_id } = await UserPlanSubscriptionFn({ payPal_plan_id })
            return payPal_subscription_id
          } catch (error) {
            setError(error as Error)
            return ''
          }
        }}
        onApprove={async (subscription) => {
          navigate({
            to: "/user/billing/success/$sub_id",
            search: { operation: "create" },
            params: { sub_id: subscription.subscriptionID! },
            state: { __tempKey }
          })
        }}
        className={"z-0"}
        style={{
          disableMaxWidth: false,
          shape: 'pill',
          color: 'silver',
          layout: 'vertical',
          label: 'subscribe'
        }} />
      {error && <ErrorC error={error} />}
    </div>
  )
}
