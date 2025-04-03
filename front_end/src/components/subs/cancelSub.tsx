import { PiSealCheck } from "react-icons/pi"
import Dialog from "../dialogs/Dialog"
import { Link, useRouteContext } from "@tanstack/react-router"
import { ErrorC } from "../errs/ErrorC"
import LoaderDiv from "../loadersMaterials/LoaderDiv"
import { TbCheckbox } from "react-icons/tb"
import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md"
import { FaCheck } from "react-icons/fa"
import { FiAlertCircle } from "react-icons/fi"
import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { newUserData } from "@/lib/user"
import { pauseSubscriptionFn } from "@/lib/userQueries/paymentsOptions"
// import { t } from "i18next"
import { useTranslation } from "react-i18next"

export function CancelSub() {
  const { t } = useTranslation(["plans"])
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const [Show, setShow] = useState(false)
  const [Reason, setReason] = useState(t("cancelSub.reason", { returnObjects: true })[1])
  // console.log("🚀 ~ CancelSub ~ Reason:", Reason)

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
          {
            t('cancelSub.cancel/pause')
          }
        </small>
      </button>
      <Dialog show={Show} setShow={setShow}>
        <div>
          <div className={"flex gap-2"}>
            <FiAlertCircle className={"text-red-700 size-10"} />
            <h3>
              {
                t('cancelSub.areYouSure')
              }
            </h3>
          </div>
          <h4 className={"flex gap-2 items-center py-2"}>
            {
              t('cancelSub.whatIf')
            }
          </h4>
          <div className={"flex gap-2"}>
            <small>
              {
                t('features')
              }
            </small>
            <small>:</small>
          </div>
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
            {
              t('cancelSub.WedeLoveToNowWhy')
            }
          </h4>
          <div>
            {t('plans:cancelSub.reason', { returnObjects: true }).map((e) => (
              <label htmlFor={e} className={"flex items-center gap-2"}>
                <input
                  id={e}
                  type="radio"
                  name="cancelReason"
                  value={e}
                  checked={e === Reason}
                  onChange={(e) => {
                    setReason(e.currentTarget.value)
                  }}
                  className="opacity-0 "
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
            className={`${Reason.includes(":") ? "" : "size-0 opacity-0"} basis-full mx-4 w-full bg-transparent border rounded-lg p-2 pb-6`}

            placeholder={t('cancelSub.why')}
          // defaultValue={Reason}
          >
          </textarea>

          {mutationPauseSubscription.isPending
            ? <div className={"flex items-center justify-center"}><LoaderDiv loader={"dots"} accent /></div>
            : mutationPauseSubscription.error
              ? <ErrorC error={mutationPauseSubscription.error} reset={mutationPauseSubscription.reset} />
              : <button className={"underline err"} onClick={() =>
                mutationPauseSubscription.mutate(user.info!.subscription!.payPal_subscription_id)
              }>
                <span>
                  {
                    t('plans:cancelSub.confirme')
                  }
                </span>
              </button>}

        </div>
      </Dialog>
      <Dialog show={mutationPauseSubscription.isSuccess} onClose={mutationPauseSubscription.reset}>
        <div>
          <div className={"flex gap-2"}>
            <PiSealCheck className={"text-green-700 size-10"} />
            <h3>
              {
                t('plans:cancelSub.successfullyDisabled')
              }
            </h3>
          </div>
          <h4>
            {
              t('cancelSub.reactiveAnytime')
            }
          </h4>
          <Link to={"/user/account"}>
            <span>
              {
                t('backToAccount')
              }
            </span>
          </Link>
        </div>
      </Dialog>
    </>
  )
}

