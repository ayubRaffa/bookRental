import { PiSealCheck } from "react-icons/pi"
import Dialog from "../dialogs/Dialog"
import { Link } from "@tanstack/react-router"
import { ErrorC } from "../errs/ErrorC"
import LoaderDiv from "../loadersMaterials/LoaderDiv"
import { FiAlertCircle } from "react-icons/fi"
import { FaCheck } from "react-icons/fa"
import { useRouteContext } from "@tanstack/react-router"
import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { ReactivateSubscriptionFn } from "@/lib/userQueries/paymentsOptions"
import { newUserData } from "@/lib/user"
import { t } from "i18next"

export function ReactivateSub() {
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
      }} className={"underline self-center mx-auto my-2"}>
        <strong>
          <em>
            {
              t('plans:reactiveSub.reactivateReq')
            }
          </em>
        </strong>
      </button>
      <Dialog show={Show} setShow={setShow}>
        <div className={"flex flex-col gap-6"}>
          <div >
            <div className={"flex gap-2"}>
              <FiAlertCircle className={"text-green-700 size-10"} />
              <h3>
                {
                  t('plans:reactiveSub.reactivateReq')
                }
              </h3>
            </div>
            <h4 className={"flex gap-2 items-center py-2"}>
              {
                t('plans:reactiveSub.why')
              }
            </h4>
            {t('plans:reactiveSub.reason', { returnObjects: true })?.map((e) => {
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
            <em className={"flex gap-2"}>
              <strong>

                {
                  t('note')
                }
              </strong>
              <small>:</small>
            </em>
            <span>
              {
                t('plans:reactiveSub.note')
              }
            </span>
          </div>
          {mutationReactivateSubscription.isPending
            ? <div className={"flex items-center justify-center"}><LoaderDiv loader={"dots"} accent /></div>
            : mutationReactivateSubscription.error
              ? <ErrorC error={mutationReactivateSubscription.error} reset={mutationReactivateSubscription.reset} />
              : <button className={"underline "} onClick={() =>
                mutationReactivateSubscription.mutate(user.info!.subscription!.payPal_subscription_id)
              }>
                <strong>
                  <em>
                    {
                      t('plans:reactiveSub.confirm')
                    }
                  </em>
                </strong>
              </button>}
          {/* <Link to={"/user/revisePlan"} className={"underline"}>
            <span>
              change plan before Reactivation
            </span>
          </Link> */}
        </div>
      </Dialog>
      <Dialog show={mutationReactivateSubscription.isSuccess} onClose={mutationReactivateSubscription.reset}>
        <div>
          <div className={"flex gap-2"}>
            <PiSealCheck className={"text-green-700 size-10"} />
            <h3>
              {
                t('plans:reactiveSub.isActiveAgain')
              }
            </h3>
          </div>
          <h4>
            {
              t('plans:reactiveSub.youCanRentNow')
            }
          </h4>
          <Link to={"/user/bookmarks"}>
            <span>
              {
                t('plans:toBookMarks')
              }
            </span>
          </Link>
        </div>
      </Dialog>
    </>
  )
}