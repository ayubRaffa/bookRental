import { Section } from '@/components/Section'
import Plans from '@/ui/Plans'
import { createFileRoute, useRouteContext } from '@tanstack/react-router'
import { FiUnlock } from 'react-icons/fi'
import { IoIosRadioButtonOn } from 'react-icons/io'
import { FaAngleDoubleDown } from 'react-icons/fa'
import { plans } from '../../../../utils/constants'


const plansInfo = {
  slogans: [
    "your Reading journey, your way!",
    "more books, less hassle",
  ],
  desc: [
    "upgrade or downgrade your subscription plan effortlessly. whether you're looking for more books to dive into or prefer to keep it simple \
    we make it easy to adjust your plan to fit your lifestyle. explore new possibilities today!",
    "take control of your book rental experience. Switch between plans to match your reading habits--whether you're and occasional reader or a book enthusiast,\
    we've got the perfect plan for you. adjust anytime and keep your journey going"
  ],
}

export const Route = createFileRoute('/user/_user/revisePlan')({
  component: C,
})


function C() {
  // const [Plan, setPlan] = useState<typeof plans[number]>(plans[3])

  const subscription = useRouteContext({
    from: '__root__', select(search) {
      console.log("🚀 ~ from:'__root__',select ~ search.userState[0].info:", search.userState[0].info)
      return search.userState[0].info!.subscription
    },
  })

  return (
    <Section noWrap title={'upgrade/downgrade plan'} noBorder icon={<FiUnlock />}>
      <div className="lg:max-w-lg md:min-w-[40re m]  mx-auto">
        {/* //todo */}
        <h1 className="text-center">{plansInfo.slogans[0]}</h1>
        <p className="text-center  self-center pb-2">
          {plansInfo.desc[1]}
        </p>
        {/* <Features /> */}
        <div className={"flex flex-col items-stretch gap-12"}>
          <div>
            <small className={"px-5"}>
              current plan:
            </small>
            {plans.map((p) => {
              if (subscription?.payPal_plan_id === p.payPal_plan_id)
                return (
                  <div key={`$plans.${p.payPal_plan_id}`}
                    className={"border-2 border-accent text-primary bg-gradient-to-r from-accent to-secondary p-2 flex justify-between items-center rounded-2xl"} >
                    <div className={'flex gap-2 items-center'}>
                      <IoIosRadioButtonOn className={'fill-white'} />
                      <div className={'flex gap-2 items-center'}>
                        <strong>
                          {p.label}
                        </strong>
                        <small>({p.name})</small>
                      </div>
                    </div>
                    <div className="">
                      <em className={`font-bold ${subscription.status === "ACTIVE" ? "text-green-600" : "text-red-700"}`}>
                        {subscription.status}
                      </em>
                    </div>
                  </div>
                )
            })}
          </div>
          <div className="relative h-0.5 my-12  bg-secondary opacity-50">
            <div className={"absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-background"}>
              <FaAngleDoubleDown className={" size-12 opacity-50 text-center mx-auto"} />
            </div>
          </div>
          <Plans />
          <CancelSub />
        </div>
      </div>
    </Section >
  )
}


//todo

function CancelSub() {
  return (
    <button className={"underline self-center mx-auto"}>
      <small>
        Cancel Subscription
      </small>
    </button>
  )
}