import Dialog from "@/components/dialogs/Dialog"
import { ErrorC } from "@/components/errs/ErrorC"
import { newUserData } from "@/lib/user"
import { SubscriptionQueryFn, UserPlanReviseFn, UserPlanSubscriptionFn } from "@/lib/userQueries/paymentsOptions"
import { polices } from "@/utils/policis"
import { PayPalButtons } from "@paypal/react-paypal-js"
import { useQuery } from "@tanstack/react-query"
import { Link, useLocation, useNavigate, useRouteContext, useRouter, useSearch } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { MdCelebration } from "react-icons/md"
import { SiProcesswire } from "react-icons/si"

export function PayPal({ payPal_plan_id }: { payPal_plan_id: string }) {
  const navigate = useNavigate()

  const location = useLocation()
  const { __tempKey } = useLocation().state

  const [user] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })


  const [error, setError] = useState<Error>()

  // const [Success, setSuccess] = useState(false)


  // if (Success) return (
  //   <Dialog show={success} setShow={setSuccess}>
  //     <C sub_id={}/>
  //   </Dialog>
  // )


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
            console.log("🚀 ~ onApprove={ ~ subscription:", subscription)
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
            console.log("payPal_subscription_id:", payPal_subscription_id)
            return payPal_subscription_id
          } catch (error) {
            setError(error as Error)
            return ''
          }
        }}
        onApprove={async (subscription) => {
          console.log("🚀 ~ onApprove={ ~ subscription:", subscription)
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


// function C({ sub_id }: { sub_id: string }) {
//   // const navigate = useNavigate()
//   const { operation } = useSearch({
//     from: "/user/_user/billing/success/$sub_id",
//   })
//   console.log("🚀 ~ C ~ operation:", operation)
//   const router = useRouter()
//   const [user, dispatch] = useRouteContext({
//     from: '__root__', select(search) {
//       return search.userState
//     },
//   })
//   console.log("🚀 ~ C ~ user:", user)
//   // const { __tempKey } = useLocation().state //todo
//   // const { sub_id } = useParams({ from: "/user/_user/billing/success/$sub_id" })
//   const { data } = useQuery(SubscriptionQueryFn({ subscription_id: sub_id }))

//   useEffect(() => {
//     if (data)
//       dispatch!(old => newUserData(old).info("subscription", data))
//   }, [data, dispatch])


//   return (
//     <div>
//       {user.info?.subscription?.status === "ACTIVE"
//         ? (
//           <div className={"flex flex-col gap-10"}>
//             <div>
//               <h3 className={"flex items-center gap-2 "}>
//                 congratulations!<MdCelebration className={"fill-accent text-4xl"} />
//               </h3>
//               <span>
//                 subscription was successfully registered
//               </span>
//               {operation === "create"
//                 ? <p className={"py-6"}>
//                   thank you for Subscribing to our service{/* //todo */}[plan]!
//                   we're thrilled to have you onboard. Enjoy exploring our collection of books.
//                   if you have any question, feel free to reach out to us.
//                 </p>
//                 : <p className={"py-6"}>
//                   your subscription has been successfully upgraded/downgraded to the your chosen plan
//                   you can now enjoy all the features of this plan
//                 </p>}

//               <small>
//                 happy reading!
//                 <br />
//               </small>
//             </div>
//             <div className={"mt-6 text-accent flex gap-4 items-center justify-between"}>
//               {/* //todo plan_id*/}
//               {/* <Link
//                 to={"/user/plans/$plan_id"}
//                 params={{ plan_id: user.info?.subscription.plan_id }}
//                 className={"flex gap-2 items-center underline"}>
//                 <span>
//                   explore benefits
//                 </span>
//                 <SiBookstack className={"text-accent"} />
//               </Link> */}
//               {/* {__tempKey ? (
//                 <Link
//                   to={__tempKey} className={"flex flex-nowrap gap-2 items-center underline"}>
//                   <span>
//                     back from where i came
//                   </span>
//                   <GrPowerReset />
//                 </Link>
//               ) : <></>} */}
//             </div>
//           </div>
//         )
//         : user.info?.subscription?.status === "APPROVAL_PENDING"
//           ? (
//             <div>
//               <h4 className={"flex items-center gap-2 "}>
//                 subscription is being processed! <SiProcesswire />
//               </h4>
//               <p className={"py-4"}>
//                 your subscription is currently being processed and is awaiting approval.
//               </p>
//               <p className={"py-4"}>
//                 please retry after a couple of seconds
//               </p>
//               <button
//                 className={"py-1 px-4 bg-accent text-primary"}
//                 onClick={() => {
//                   router.invalidate()
//                 }}>
//                 <span>
//                   retry now!
//                 </span>
//               </button>
//             </div>
//           )
//           : <></>}
//     </div>
//   )
// }