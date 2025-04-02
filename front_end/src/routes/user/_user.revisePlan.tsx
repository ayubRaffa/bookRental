import { Section } from '@/components/Section'
import Plans from '@/ui/Plans'
import { createFileRoute, redirect, useRouteContext } from '@tanstack/react-router'
import { FiUnlock } from 'react-icons/fi'
import { IoIosRadioButtonOn } from 'react-icons/io'
import { LANGUAGES, plans } from '../../../../utils/constants'
import { GiUpgrade } from 'react-icons/gi'
import { useMemo, useState } from 'react'
import { RefreshRentHistory, RefreshSubscription } from '@/components/RefreshBtn'
import { formatDistance, formatDistanceToNow } from 'date-fns'
import { useTranslation } from 'react-i18next'
import { CancelSub } from '@/components/subs/cancelSub'
import { ReactivateSub } from '@/components/subs/reactivateSub'
// import { t } from 'i18next'
// import { plansInfo } from '@/utils/consts'


export const Route = createFileRoute('/user/_user/revisePlan')({
  beforeLoad(ctx) {
    if (!ctx.context.userState[0].info?.subscription) throw redirect({ to: '/user/plans' });
  },
  component: C,
})


function C() {
  const { i18n: { language }, t } = useTranslation(["plans"])
  const [, setReRender] = useState(false)


  const { subscription } = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[0].info!
    },
  })

  const subscribedPlan = useMemo(() => plans.find((e) => e.payPal_plan_id === subscription?.payPal_plan_id), [subscription])


  return (
    <Section noWrap title={'upgrade/downgrade plan'} noBorder icon={<FiUnlock />}>
      <div className="lg:max-w-lg md:min-w-[40re m]  mx-auto">
        {/* //todo */}
        <h1 className="text-center">{
          t("plans:slogans.4")
        }</h1>
        <p className="text-center  self-center pb-2">
          {
            t("plans:desc.3")
          }
        </p>
        <RefreshSubscription setReRender={setReRender} />
        <div className={"flex flex-col items-stretch gap-12"}>
          {subscribedPlan && <div>
            <div className={"flex gap-2"}>
              <small className={"px-5"}>
                {
                  t("currentPlan")
                }
              </small>
              <small>:</small>
            </div>
            {subscription?.status === "ACTIVE"
              ?
              <div>
                <div className={"border-2 border-accent text-primary bg-gradient-to-r from-accent to-secondary p-2 flex justify-between items-center rounded-2xl"} >
                  <div className={'flex gap-2 items-center'}>
                    <IoIosRadioButtonOn className={'fill-white'} />
                    <div className={'flex gap-2 items-center'}>
                      <strong>
                        {subscribedPlan.label}
                      </strong>
                      <small>{subscribedPlan.name}</small>
                    </div>
                  </div>
                  <div className="">
                    <em className={`font-bold ${subscription!.status === "ACTIVE" ? "text-green-600" : "text-red-700"}`}>
                      {subscription!.status}
                    </em>
                  </div>
                </div>
                <div className={"px-8 py-2"}>
                  <div className={"py-2 flex gap-2 flex-wrap justify-between"}>
                    <div className={"flex gap-2 items-center"}>
                      <small>
                        {
                          t("monthlyFee")
                        }
                      </small>
                      <small>:</small>
                      <div className={"self-e nd"}>
                        <em
                          className={`items-center flex-nowrap text-xl  inline-flex gap-1 `}
                        >
                          {subscribedPlan.monthFee}
                          <>.د.م </>
                        </em>
                        <small>/</small>
                        <small>
                          {
                            t("month")
                          }
                        </small>
                      </div>
                    </div>
                    <div className={"flex gap-2 items-center"}>
                      <small>
                        {
                          t("period")
                        }
                      </small>
                      <small>:</small>
                      <em>
                        {subscribedPlan.period}
                      </em>
                    </div>
                  </div>
                  <div className={"py-2 flex gap-2 flex-wrap justify-between"}>
                    <div className={"flex gap-2 items-center"}>
                      <small>
                        {
                          t("MaxPerMonth")
                        }
                      </small>
                      <small>:</small>
                      <em>{subscribedPlan.max_books_per_month}</em>
                    </div>
                    <div className={"flex gap-2 items-center"}>
                      <small>
                        {
                          t("maxConcurrent")
                        }
                      </small>
                      <small>:</small>
                      <em>
                        {subscribedPlan.max_concurrent_books}
                      </em>
                    </div>
                  </div>

                  <div className={"py-2 flex gap-2 flex-wrap justify-between"}>
                    {subscription?.start_date && <div className={"flex gap-2 items-center"}>
                      <small>
                        {
                          t("startDate")
                        }
                      </small>
                      <small>:</small>
                      <em>
                        {formatDistance(new Date(), new Date(subscription.expiration_date),
                          { addSuffix: true, locale: LANGUAGES.find((e) => (e.code === language))?.locale })}
                      </em>
                    </div>}
                    {subscription?.expiration_date && <div className={"flex gap-2 items-center"}>
                      <small>
                        {
                          t("expDate")
                        }
                      </small>
                      <small>:</small>
                      <em>
                        {formatDistanceToNow(new Date(subscription.expiration_date),
                          { addSuffix: true, locale: LANGUAGES.find((e) => (e.code === language))?.locale })}
                      </em>
                    </div>}
                    {subscription?.next_billing_time && <div className={"flex gap-2 items-center"}>
                      <small>
                        {
                          t("nextBillingDate")
                        }
                      </small>
                      <small>:</small>
                      <em>
                        {formatDistanceToNow(new Date(subscription.next_billing_time),
                          { addSuffix: true, locale: LANGUAGES.find((e) => (e.code === language))?.locale })}
                      </em>
                    </div>}
                    {subscription?.suspension_date && <div className={"flex gap-2 items-center"}>
                      <small>
                        {
                          t("susDate")
                        }
                      </small>
                      <small>:</small>
                      <em>
                        {subscription.suspension_date}
                      </em>
                    </div>}
                  </div>
                </div>
              </div>
              : <div className={"px-8 py-2"}>
                <em>
                  <strong className={"err"}>
                    {
                      t("noActiveSub")
                    }
                  </strong>
                </em>
                <div className={""}>
                  <div className={"flex gap-2 items-center"}>
                    <small>
                      {
                        t("subPlan")
                      }
                    </small>
                    <small>:</small>
                    <span>{subscribedPlan.label}</span>
                  </div>
                  <div className={"flex gap-2 items-center"}>
                    <small>
                      {
                        t("subStatus")
                      }
                    </small>
                    <small>:</small>
                    <em>
                      {subscription?.status}
                    </em>
                  </div>
                </div>
                {subscription?.status === "APPROVAL_PENDING" || subscription?.status === "APPROVED"
                  ? <RefreshRentHistory reRender={setReRender} />
                  : <ReactivateSub />
                }
              </div>}

          </div>}

          <div className="relative h-0.5 my-12  bg-secondary opacity-50">
            <div className={"absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-background"}>
              <span>
                {
                  t("upgradePlan")
                }
              </span>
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



