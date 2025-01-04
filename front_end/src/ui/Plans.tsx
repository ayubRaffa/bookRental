import { ErrorC } from "@/components/errs/ErrorC"
import { UserPlanReviseFn, UserPlanSubscriptionFn } from "@/lib/userQueries/paymentsOptions"
import { polices } from "@/utils/policis"
import { PayPalButtons } from "@paypal/react-paypal-js"
import { useMutation } from "@tanstack/react-query"
import { Link, useRouteContext } from "@tanstack/react-router"
import { useLocation, useNavigate } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { BsFire } from "react-icons/bs"
import { FaCheck } from "react-icons/fa"
import { IoIosRadioButtonOff, IoIosRadioButtonOn } from "react-icons/io"
import { plans } from "../../../utils/constants"

const Plans = () => {
  const subscription = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0].info?.subscription
    },
  })
  const [Plan, setPlan] = useState<typeof plans[number]>(plans[3])

  const [period, setPeriod] = useState<typeof plans[number]["period"]>("yearly")
  useEffect(() => {
    setPlan(plans[period === "monthly" ? 2 : 3])
  }, [period])

  return (
    <>
      <div className={'flex flex-col gap-8  '}>
        <div className={'mx-6 relative bg-primary rounded-lg'}>
          <div
            className={
              ' z-10 gap-4 flex justify-around items-center relative'
            }
          >
            <button
              className={`px-4 py-2 basis-1/2 shrink-0 grow-0  ${period === "monthly" ? 'text-primary' : ''}`}
              onClick={() => {
                return setPeriod("monthly")
              }}
            >
              <span>pay monthly</span>
            </button>
            <button
              className={`${period === "yearly" ? 'text-primary' : ''}  px-4 py-2 basis-1/2 shrink-0 grow-0  flex gap-1 items-center `}
              onClick={() => {
                return setPeriod("yearly")
              }}
            >
              <span>pay yearly</span>
              <span className={'text-xs px-0.5'}>
                20% off <BsFire className={'inline fill-red-500'} />
              </span>
            </button>
          </div>
          <div
            className={`-z-0 pointer-events-none absolute ${period === "monthly" ? 'left-0' : 'left-1/2'} w-1/2 inset-y-0 rounded-xl bg-gradient-to-r from-accent to-secondary`}
          />
        </div>

        <div className="flex flex-col gap-2">
          <small className={"px-5"}>
            select plan:
          </small>
          {plans.map((e) => {
            if (period === e.period)
              return (
                <button

                  key={`plans.${e.payPal_plan_id}`}
                  onClick={() => {
                    return setPlan(e)
                  }}
                  className={`
                    ${subscription?.payPal_plan_id === e.payPal_plan_id
                      ? "opacity-50 pointer-events-none cursor-none"
                      : e.payPal_plan_id === Plan?.payPal_plan_id
                        ? 'border-2 border-accent'
                        : 'border'}
                     p-2 flex justify-between items-center rounded-2xl`}
                >
                  <div className={'flex  gap-2 items-center'}>
                    {e.payPal_plan_id === Plan?.payPal_plan_id ? (
                      <IoIosRadioButtonOn className={'fill-accent'} />
                    ) : (
                      <IoIosRadioButtonOff />
                    )}
                    <div className={'flex gap-2 items-center'}>
                      <strong
                        className={
                          e.payPal_plan_id === Plan?.payPal_plan_id ? 'text-accent text-lg' : ''
                        }
                      >
                        {e.label}
                      </strong>
                      <small>({e.name})</small>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {period === "yearly" ? (
                      <>
                        <small className={'line-through'}>
                          {e.monthFee}
                        </small>{' '}
                        <strong
                          className={`text-xl ${e.payPal_plan_id === Plan?.payPal_plan_id ? 'text-accent' : ''} inline-flex gap-1`}
                        >
                          {e.monthFee}
                          <>.د.م </>
                        </strong>
                        <small>/ month</small>
                      </>
                    ) : (
                      <>
                        <strong
                          className={`text-xl ${e.payPal_plan_id === Plan?.payPal_plan_id ? 'text-accent' : ''} inline-flex gap-1`}
                        >
                          {e.monthFee}
                          <>.د.م </>
                        </strong>
                        <small>/ month</small>
                      </>
                    )}
                  </div>
                </button>
              )
          })}
        </div>
        <div className=""></div>
        <div className={'flex flex-col gap-3 px-4 py-4 bg-primary'}>
          <div className={'flex flex-col gap-1'}>
            <span>{Plan?.label} </span>
            <small className={'px-3'}>{Plan?.description}</small>
          </div>
          <small>features:</small>
          {Plan?.features?.map((e) => {
            return (
              <div key={`plan.features.${e}`} className={'flex gap-3 px-3'}>
                <FaCheck className={'fill-accent'} />
                <span
                  dangerouslySetInnerHTML={{
                    __html: e,
                  }}
                ></span>
              </div>
            )
          })}
        </div>

        <PayPal plan_id={Plan.payPal_plan_id} />
      </div>

    </>
  )
}

export default Plans


function PayPal({ plan_id }: { plan_id: string }) {
  const navigate = useNavigate()

  const location = useLocation()

  const revisePlanMutation = useMutation({
    mutationFn: UserPlanReviseFn,
    onSuccess(data, variables, context) {
      //todo
    },
    onError(error, variables, context) {

    },
  })

  const [user] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })


  const [error, setError] = useState<Error>()
  if (user.status !== "loggedIn") return (
    <Link
      to={'/user/payment'}
      className={
        'self-center  px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary'
      }
    >
      <strong className={'uppercase'}>sign up</strong>
    </Link>
  )
  if (user.info?.subscription) return (
    // <button
    //   onClick={async () => {
    //     await revisePlanMutation.mutateAsync({
    //       new_plan_id: plan_id,
    //       subscription_id: user.info!.subscription!.payPal_subscription_id,
    //       token: user.info!.token!
    //     })

    //   }}
    //   className={
    //     'self-center  px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary'
    //   }
    // >
    //   <strong className={'uppercase'}>upgrade/downgrade</strong>
    // </button>
    <>
      <div className="flex items-center gap-3 mb-12">
        <em className={"err self-start text-sm"}>
          note:
        </em>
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
              const { new_plan_id, subscription_id } = await UserPlanReviseFn({
                new_plan_id: plan_id,
                subscription_id: user.info!.subscription!.payPal_subscription_id,
                token: user.info!.token!
              })
              return subscription_id
            } catch (error) {
              setError(error as Error)
              return ''
            }
          }}
          onApprove={async (subscription) => {
            navigate({
              to: "/user/billing/success/$sub_id",
              search: { operation: "revise" },
              params: { sub_id: subscription.subscriptionID! },
              state: { __tempKey: location.pathname }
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
            const { id } = await UserPlanSubscriptionFn({ plan_id, token: user.info!.token! })
            console.log("id:", id)
            return id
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
            state: { __tempKey: location.pathname }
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