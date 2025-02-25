import { Section } from '@/components/Section'
import Plans from '@/ui/Plans'
import { createFileRoute, Link, useRouteContext } from '@tanstack/react-router'
import { FiAlertCircle, FiUnlock } from 'react-icons/fi'
import { IoIosRadioButtonOn } from 'react-icons/io'
import { FaCheck } from 'react-icons/fa'
import { plans, plansInfo } from '../../../../utils/constants'
import { GiUpgrade } from 'react-icons/gi'
import Dialog from '@/components/dialogs/Dialog'
import { useMemo, useState } from 'react'
import { TbCheckbox } from 'react-icons/tb'
import { MdOutlineCheckBoxOutlineBlank } from 'react-icons/md'
import { useMutation } from '@tanstack/react-query'
import { pauseSubscriptionFn, ReactivateSubscriptionFn } from '@/lib/userQueries/paymentsOptions'
import { ErrorC } from '@/components/errs/ErrorC'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { newUserData } from '@/lib/user'
import { PiSealCheck } from 'react-icons/pi'
import { RefreshSubscription } from '@/components/RefreshBtn'




export const Route = createFileRoute('/user/_user/revisePlan')({
  component: C,
})


function C() {
  const [, setReRender] = useState(false)


  const { subscription } = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[0].info!
    },
  })
  console.log("🚀 ~ C ~ subscription:", subscription)

  const plan = useMemo(() => plans.find((e) => e.payPal_plan_id === subscription?.payPal_plan_id), [subscription])




  return (
    <Section noWrap title={'upgrade/downgrade plan'} noBorder icon={<FiUnlock />}>
      <div className="lg:max-w-lg md:min-w-[40re m]  mx-auto">
        {/* //todo */}
        <h1 className="text-center">{plansInfo.slogans[0]}</h1>
        <p className="text-center  self-center pb-2">
          {plansInfo.desc[1]}
        </p>
        <RefreshSubscription setReRender={setReRender} />
        <div className={"flex flex-col items-stretch gap-12"}>
          {plan && <div>
            <small className={"px-5"}>
              current plan:
            </small>
            {subscription?.status === "ACTIVE"
              ? <div className={"border-2 border-accent text-primary bg-gradient-to-r from-accent to-secondary p-2 flex justify-between items-center rounded-2xl"} >
                <div className={'flex gap-2 items-center'}>
                  <IoIosRadioButtonOn className={'fill-white'} />
                  <div className={'flex gap-2 items-center'}>
                    <strong>
                      {plan.label}
                    </strong>
                    <small>{plan.name}</small>
                  </div>
                </div>
                <div className="">
                  <em className={`font-bold ${subscription!.status === "ACTIVE" ? "text-green-600" : "text-red-700"}`}>
                    {subscription!.status}
                  </em>
                </div>
              </div>
              : <div>
                <span className={"err"}>
                  no active subscription
                </span>
              </div>}
          </div>}
          <div className="relative h-0.5 my-12  bg-secondary opacity-50">
            <div className={"absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-background"}>
              <GiUpgrade className={"scale-125 rotate-180 size-12 opacity-50 text-center mx-auto"} />
            </div>
          </div>
          <Plans />
          {/* //todo */}
          {subscription?.status === "ACTIVE" ? <CancelSub /> : <ReactivateSub />}

        </div>
      </div>
    </Section >
  )
}


function CancelSub() {
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const [Show, setShow] = useState(false)
  const [Reason, setReason] = useState("")

  const mutationPauseSubscription = useMutation({
    mutationFn: pauseSubscriptionFn,
    onSuccess(data) {
      //todo
      dispatch!(old => newUserData(old).info("subscription", data))
    },
  })

  return (
    <>
      <button onClick={() => {
        setShow((e) => (!e))
      }} className={"underline self-center mx-auto"}>
        <small>
          cancel/pause Subscription
        </small>
      </button>
      <Dialog show={Show} setShow={setShow}>
        <div>
          <div className={"flex gap-2"}>
            <FiAlertCircle className={"text-green-700 size-10"} />
            <h3>
              are you sure you want to pause your subscription !?
            </h3>
          </div>
          <h4 className={"flex gap-2 items-center py-2"}>
            what happens if you cancel/pause
          </h4>
          <small>features:</small>
          {["you will lose access to book rentals after your current billing cycle",
            "your reading history will be saved, but you won't be able to rent new books.",
            "you can reactivate your subscription anytime"
          ]?.map((e) => {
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
        <div className="border-y" />
        <div>
          <h4 className={"flex gap-2 items-center py-2"}>
            we'd love to hear why you're leave:
          </h4>
          <div>
            {["too expensive",
              "not enough book variety",
              "not using the service enough",
              "found a better alternative",
              "other:"].map((e, i) => (
                <label htmlFor={e} className={"flex items-center gap-2"}>
                  <input
                    id={e}
                    type="radio"
                    name="cancelReason"
                    value={Reason}
                    checked={i === 0}
                    onChange={(e) => (setReason(e.target.value))}
                    className="opacity-0 size-0"
                  />
                  {e === Reason
                    ? <TbCheckbox className={"stroke-accent size-6"} />
                    : <MdOutlineCheckBoxOutlineBlank className={"stroke-accent size-6"} />}
                  {e}
                </label>
              ))}
          </div>
          <textarea
            cols={80}
            rows={3}
            onChange={(e) => {
              setReason(e.target.value)
            }}
            className="basis-full mx-4 w-full bg-transparent border rounded-lg p-2 pb-6"

            placeholder={" why would you like to cancel your book request?"}
            defaultValue={Reason}
          >
          </textarea>

          {mutationPauseSubscription.isPending
            ? <div className={"flex items-center justify-center"}><LoaderDiv loader={"dots"} accent /></div>
            : mutationPauseSubscription.error
              ? <ErrorC error={mutationPauseSubscription.error} reset={mutationPauseSubscription.reset} />
              : <button className={"underline"} onClick={() =>
                mutationPauseSubscription.mutate({ token: user.info!.token })
              }>
                <span>
                  confirm Deactivation
                </span>
              </button>}

        </div>
      </Dialog>
      <Dialog show={mutationPauseSubscription.isSuccess} onClose={mutationPauseSubscription.reset}>
        <div>
          <div className={"flex gap-2"}>
            <PiSealCheck className={"text-green-700 size-10"} />
            <h3>
              your subscription has been deactivated.
            </h3>
          </div>
          <h4>
            your can reactivate anytime in your account settings.
          </h4>
          <Link to={"/user/account"}>
            <span>
              Go to account Settings
            </span>
          </Link>
        </div>
      </Dialog>
    </>
  )
}
function ReactivateSub() {
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const [Show, setShow] = useState(false)
  // const [Reason, setReason] = useState("")

  const mutationReactivateSubscription = useMutation({
    mutationFn: ReactivateSubscriptionFn,
    onSuccess(data) {
      //todo
      dispatch!(old => newUserData(old).info("subscription", data))
    },
  })



  return (
    <>
      <button onClick={() => {
        setShow((e) => (!e))
      }} className={"underline self-center mx-auto"}>
        <small>
          reactivate Subscription
        </small>
      </button>
      <Dialog show={Show} setShow={setShow}>
        <div>
          <div className={"flex gap-2"}>
            <FiAlertCircle className={"text-green-700 size-10"} />
            <h3>
              are you sure you want to pause your subscription !?
            </h3>
          </div>
          <h4 className={"flex gap-2 items-center py-2"}>
            by reactivation your subscription, you will
          </h4>
          {["Regain access to book rentals immediately",
            "keep your reading history and preference.",
            "be charged only the monthly fee upon reactivation"
          ]?.map((e) => {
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
        <div className="border-y" />
        <div className={"flex items-center gap-2"}>
          <em>
            <strong>
              note!
            </strong>
          </em>
          <span>
            your billing cycle will restart today
          </span>
        </div>
        {mutationReactivateSubscription.isPending
          ? <div className={"flex items-center justify-center"}><LoaderDiv loader={"dots"} accent /></div>
          : mutationReactivateSubscription.error
            ? <ErrorC error={mutationReactivateSubscription.error} reset={mutationReactivateSubscription.reset} />
            : <button className={"underline"} onClick={() =>
              mutationReactivateSubscription.mutate({ token: user.info!.token })
            }>
              <span>
                confirm Reactivation
              </span>
            </button>}
        <Link to={"/user/revisePlan"} className={"underline"}>
          <span>
            change plan before Reactivation
          </span>
        </Link>
      </Dialog>
      <Dialog show={mutationReactivateSubscription.isSuccess} onClose={mutationReactivateSubscription.reset}>
        <div>
          <div className={"flex gap-2"}>
            <PiSealCheck className={"text-green-700 size-10"} />
            <h3>
              your subscription is active again!
            </h3>
          </div>
          <h4>
            you can now rent books. happy reading!
          </h4>
          <Link to={"/user/bookmarks"}>
            <span>
              Go to my bookmarks
            </span>
          </Link>
        </div>
      </Dialog>
    </>
  )
}

