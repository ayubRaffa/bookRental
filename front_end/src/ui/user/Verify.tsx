import { useForm } from "@tanstack/react-form"
import { useNavigate, useRouteContext } from "@tanstack/react-router"
import { verifyUserMutationSchema } from "../../../../schema/user"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { BiUser } from "react-icons/bi"
import { ResendUserMutationFn, VerifyUserMutationFn } from "@/lib/userQueries/userMutateOptions"
import { Section } from "@/components/Section"
import { TfiEmail } from "react-icons/tfi"
import { FaThumbsUp } from "react-icons/fa"
import { useEffect, useMemo, useRef, useState } from "react"
import { addSeconds, differenceInSeconds } from "date-fns"
// import { addTime } from "../../../../utils/utils"
import { RememberMe } from "./SignIn"
import { ErrorC } from "@/components/errs/ErrorC"
import { newUserData } from "@/lib/user"
import { useMutation } from "@tanstack/react-query"
import LoaderDiv from "@/components/loadersMaterials/LoaderDiv"
import { t } from "i18next"
// import { useTranslation } from "react-i18next"

const Verify = () => {
  const nav = useNavigate()
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState!
    },
  })
  const StayInState = useState(true)

  const verifyUserMutation = useMutation({
    mutationFn: VerifyUserMutationFn,
    onSuccess: (data) => {
      nav({ to: "/user/loginCallback/$tempId", params: { tempId: data.tempId } })
    },
  })

  // const { t } = useTranslation(["user"])


  const form = useForm({
    defaultValues: {
      email: user?.info?.email || "",
      verificationCode: ""
    },
    onSubmit: async ({ value }) => {
      await verifyUserMutation.mutateAsync(value)
    },
    validators: {
      onChange: verifyUserMutationSchema,
      onChangeAsync: async ({ value }) => {
        await verifyUserMutation.mutateAsync(value)
        return undefined
      },
    },
    validatorAdapter: zodValidator()
  })
  return (
    <Section noWrap title={"email verification"} icon={
      <TfiEmail />
    }>
      <div className="flex flex-col gap-6 p-4 border rounded-lg border-slate-400 border-opacity-20">
        <h4 className="text-teint flex gap-2 items-center">
          {
            t("user:emailVerification.nicelyDone")
          } <FaThumbsUp />
        </h4>
        <div>
          <p>
            {
              t("user:emailVerification.emailSentTo")
            }
            <a href="mailto:" target="_blank" rel="noopener noreferrer" className="hover:opacity-75 focus:opacity-75">
              <span className="px-1 text-accent">
                {' "'}
                <span className="underline underline-offset-2 ">{user!.info?.email}</span>
                {'" '}
              </span>
            </a>
            .
          </p>
          <p>
            {
              t("user:emailVerification.checkAccount")
            }
          </p>
        </div>
        <form
          className={" flex flex-col gap-4 items-stretch"}
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
        >
          <div className='py-1 px-2 bg-primary flex justify-between gap-2 items-center rounded-lg'>
            <form.Field
              name="verificationCode"
              children={(field) => {
                return (
                  <label htmlFor="Code" className="flex gap-3 items-center p-2" >
                    <BiUser className="text-2xl md:text-3xl shrink-0 fill-white" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex justify-between items-baseline">
                        <div className={"flex gap-2"}>
                          <small>
                            {
                              t("user:emailVerification.code")
                            }
                          </small>
                          <small>:</small>
                        </div>
                      </div>
                      <input
                        type="text"
                        placeholder='6 digits code...'
                        id={"Code"}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className='bg-transparent w-full text-lg text-start  '
                      />
                      {field.state.meta.isTouched && field.state.meta.errors.length ? (
                        <small>{field.state.meta.errors.join(',')}</small>
                      ) : null}
                      <em>
                        {field.state.meta.isValidating ? 'Validating...' : null}
                      </em>
                    </div>
                  </label>
                )
              }}
            />

            <form.Subscribe
              selector={(state) => [state.canSubmit]}
              children={([canSubmit]) => (
                <>
                  <button type="submit" disabled={!canSubmit}>
                    {(verifyUserMutation.isPending) ? (
                      <LoaderDiv loader={"dots"} />
                    ) : (
                      <small className='rounded p-0.5'>
                        {
                          t("send")
                        }
                      </small>
                    )}
                  </button>
                  {/* <button type="reset" onClick={() => form.reset()}>
                Reset
              </button> */}
                </>
              )}
            />
          </div>
          {verifyUserMutation.isError ? (
            <div>
              <ErrorC error={verifyUserMutation.error} />
            </div>
          ) : <></>}
          <ResendEmail />
          <RememberMe StayInState={StayInState} />
          <div className="relative mt-5">
            <small className="">
              {
                t("user:emailVerification.didntFindEmail")
              }
              <br />
            </small>
            <small>
              {
                t("user:emailVerification.checkSpamInbox")
              }
            </small>
            <span className={"bg"}>
              {
                t("user:emailVerification.reportNotSpam")
              }
            </span>

          </div>

          <button
            className={"underline text-accent"}
            onClick={() => {
              dispatch!(old => newUserData(old).logout())
            }}>
            <small>
              {
                t("user:emailVerification.startOver")
              }
            </small>
          </button>

        </form>
      </div>

    </Section >
  )
}

export default Verify



function ResendEmail() {
  const user = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]!
    },
  })


  const [SentAt, setSentAt] = useState(new Date())
  const ResendUserMutation = useMutation({
    mutationFn: ResendUserMutationFn,
    onSuccess: (user) => {
      setSentAt(new Date(user.sentAt))
    }
  })
  const date = useMemo(() => new Date(), [ResendUserMutation.isSuccess])

  const DiffInSecond = useMemo(() => {
    return differenceInSeconds(SentAt, date)
  }, [SentAt])

  const CanResend = useMemo(() => {
    if (ResendUserMutation.isIdle) return true
    return !!(DiffInSecond > 30)
  }, [DiffInSecond, ResendUserMutation.isIdle])

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (CanResend || DiffInSecond > 30) return clearInterval(intervalId)
      // console.count("first")
      setSentAt((prevCount) => new Date(addSeconds(prevCount, 1)));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [CanResend]);

  return (
    <>
      {/* //todo (new Date().toTimeString() - ResendUserMutation.data.sentAt < 10) */}
      {ResendUserMutation.isPending
        ? <small><LoaderDiv loader={"dots"} /></small>
        : !CanResend
          ? (
            <div className={"flex gap-2 justify-between"}>
              <small className={"text-accent"}>
                {
                  t("user:emailVerification.emailSent")
                }
              </small>

              <div className={"flex gap-2"}>
                <small className={"px-4"}>
                  send again in
                </small>
                {30 - DiffInSecond}
              </div>
            </div>
          )
          : (
            <>
              <button
                className={`self-start underline text-accent`}
                onClick={async () => {
                  return ResendUserMutation.mutateAsync(user!.info!.email)
                }}
              >
                <small>
                  {
                    t("user:emailVerification.sendCodeAgain")
                  }
                </small>
              </button>
            </>
          )}
    </>
  )
}