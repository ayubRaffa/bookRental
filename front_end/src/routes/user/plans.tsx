import { ErrorC } from '@/components/errs/ErrorC'
import { Section } from '@/components/Section'
import { UserPlanSubscriptionFn, UserPlanReviseFn } from '@/lib/userQueries/paymentsOptions'
import { Features } from '@/ui/ServiceFeatures'
import { faq } from '@/utils/FAQ'
import { plans, plansInfo, type plans as P } from '@/utils/plans'
import { PayPalButtons } from '@paypal/react-paypal-js'
import { useMutation } from '@tanstack/react-query'
import { createFileRoute, Link, useLocation, useNavigate, useRouteContext } from '@tanstack/react-router'
import { useState } from 'react'
import { FaCheck, FaFire } from 'react-icons/fa'
import { FiUnlock } from 'react-icons/fi'
import { IoIosRadioButtonOn, IoIosRadioButtonOff } from 'react-icons/io'
import { TfiAngleRight } from 'react-icons/tfi'

export const Route = createFileRoute('/user/plans')({
  // beforeLoad({context:{userState}}) {
  //   if(userState[0].info?.subscription?.status === "ACTIVE")
  //     throw
  // },
  component: C,


})

function C() {
  const [YearlyFee, setYearlyFee] = useState(true)
  const [Plan, setPlan] = useState<P>(plans[1])
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })


  return (
    <Section noWrap title={'subscription plan'} noBorder icon={<FiUnlock />}>
      <div className="md:max-w-md md:min-w-[40rem]  mx-auto">
        <h1 className="text-center">{plansInfo.plans.slogans[0]}</h1>
        <p className="text-center  self-center pb-2">
          {plansInfo.plans.desc[0]}
        </p>
        <Features />
        <div className={'flex flex-col gap-8  '}>
          <div className={'mx-6 relative bg-primary rounded-lg'}>
            <div
              className={
                ' z-10 gap-4 flex justify-around items-center relative'
              }
            >
              <button
                className={`px-4 py-2 basis-1/2 shrink-0 grow-0  ${!YearlyFee ? 'text-primary' : ''}`}
                onClick={() => {
                  return setYearlyFee(false)
                }}
              >
                <span>pay monthly</span>
              </button>
              <button
                className={`${YearlyFee ? 'text-primary' : ''}  px-4 py-2 basis-1/2 shrink-0 grow-0  flex gap-1 items-center `}
                onClick={() => {
                  return setYearlyFee(true)
                }}
              >
                <span>pay yearly</span>
                <span className={'text-xs'}>
                  (20% off <FaFire className={'inline fill-red-500'} />)
                </span>
              </button>
            </div>
            <div
              className={`-z-0 pointer-events-none absolute ${!YearlyFee ? 'left-0' : 'left-1/2'} w-1/2 inset-y-0 rounded-xl bg-gradient-to-r from-accent to-secondary`}
            />
          </div>
          <div className="flex flex-col gap-2">
            {plans.map((e) => {
              return (
                <button

                  key={`plans.${e.id}`}
                  onClick={() => {
                    return setPlan(e)
                  }}
                  className={` ${e.id === Plan?.id ? 'border-2 border-accent' : 'border'}  p-2 flex justify-between items-center rounded-2xl`}
                >
                  <div className={'flex gap-2 items-center'}>
                    {e.id === Plan?.id ? (
                      <IoIosRadioButtonOn className={'fill-accent'} />
                    ) : (
                      <IoIosRadioButtonOff />
                    )}
                    <div className={'flex gap-2 items-center'}>
                      <strong
                        className={
                          e.id === Plan?.id ? 'text-accent text-lg' : ''
                        }
                      >
                        {e.label}
                      </strong>
                      <small>({e.id})</small>
                    </div>
                  </div>
                  <div className="">
                    {YearlyFee ? (
                      <div>
                        <small className={'line-through'}>
                          {e.periods.monthly.monthFee}
                        </small>{' '}
                        <strong
                          className={`text-xl ${e.id === Plan?.id ? 'text-accent' : ''} inline-flex gap-1`}
                        >
                          {e.periods.yearly.monthFee}
                          <>.د.م </>
                        </strong>
                        <small>/ month</small>
                      </div>
                    ) : (
                      <div>
                        <strong
                          className={`text-xl ${e.id === Plan?.id ? 'text-accent' : ''} inline-flex gap-1`}
                        >
                          {e.periods.monthly.monthFee}
                          <>.د.م </>
                        </strong>
                        <small>/ month</small>
                      </div>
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
          <PayPal plan_id={Plan.periods[YearlyFee ? 'yearly' : 'monthly'].plan_id} />
        </div>
        {/* <Outlet /> */}
        {/* //! faq */}
        <div className="pt-12 px-6">
          <Faq />
        </div>
      </div>
    </Section>
  )
}

function Faq() {
  const [Unfold, setUnfold] = useState(-1)
  return (
    <>
      <span>frequently asked questions</span>
      {faq.map((e, i) => {
        return (
          <div key={`faq.${e.q}`} className={'my-2 py-4 px-2'}>
            <button
              onClick={() => {
                setUnfold((e) => (i === e ? -1 : i))
              }}
              className="w-full flex items-center gap-4"
            >
              <TfiAngleRight
                className={`size-3 ${Unfold === i ? 'rotate-90' : ''}`}
              />
              <strong className={'text-start'}>{e.q}</strong>
            </button>
            <div className={`${Unfold === i ? 'block' : 'hidden'} px-8 py-2`}>
              <p>{e.a}</p>
            </div>
          </div>
        )
      })}
    </>
  )
}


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
      <strong className={'uppercase'}>subscribe</strong>
    </Link>
  )
  if (user.info?.subscription?.status === "ACTIVE") return (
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
    <div className={"max-w-md mx-auto my-4"}>
      <PayPalButtons

        createSubscription={async () => {
          try {
            const { newSubscription: { plan_id: new_plan_id } } = await UserPlanReviseFn({
              new_plan_id: plan_id,
              subscription_id: user.info!.subscription!.payPal_subscription_id,
              token: user.info!.token!
            })
            return user.info!.subscription!.payPal_subscription_id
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