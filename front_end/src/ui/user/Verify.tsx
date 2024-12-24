import { useForm } from "@tanstack/react-form"
import { useRouteContext, useRouter } from "@tanstack/react-router"
import { userMutationSchema, verifyUserMutationSchema } from "../../../../schema/user"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { BiUser } from "react-icons/bi"
import { ResendUserMutationFn, useReactMutation, VerifyUserMutationFn } from "@/lib/userQueries/userMutateOptions"
import { Section } from "@/components/Section"
import { TfiEmail } from "react-icons/tfi"
import { FaThumbsUp } from "react-icons/fa"
import { useEffect, useMemo, useRef, useState } from "react"
import { differenceInSeconds } from "date-fns"
import { addTime } from "../../../../utils/utils"
import LoaderDots from "@/components/loadersMaterials/LoaderDots"
import LoaderCercle from "@/components/loadersMaterials/LoaderCercle"
import { RememberMe } from "./SignIn"
import { ErrorC } from "@/components/errs/ErrorC"
import { updateUser } from "@/lib/user"

const Verify = () => {
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState!
    },
  })
  const StayInState = useState(false)

  const verifyUserMutation = useReactMutation({
    mutationFn: VerifyUserMutationFn,
    onSuccess: (newUser) => {
      if (dispatch)
        dispatch((old) => {
          return updateUser(old).login(newUser, StayInState[0])
        })

    },
    onSettled(data, error, variables, context) {
      console.log("🚀 ~ onSettled ~ data, error, variables, context:", data, error, variables, context)

    },
  })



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
          nicely done <FaThumbsUp />
        </h4>
        <div>
          <p>
            an email was sent to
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
            check your inbox and verify your account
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
                        <small>
                          Code:
                        </small>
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
                      <LoaderCercle />
                    ) : (
                      <small className='rounded p-0.5'>send</small>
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
              couldn&apos;t find the email?
              <br />
              check the spam inbox, then click <span className={"bg"}>&quot;report not spam&quot;</span>
            </small>

          </div>

          <button
            className={"underline text-accent"}
            onClick={() => {
              dispatch!(old => updateUser(old).logout())
            }}>
            <small>
              start over !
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
  const ResendUserMutation = useReactMutation({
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
      console.count("first")
      setSentAt((prevCount) => new Date(addTime(1000, prevCount)));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [CanResend]);

  return (
    <>
      {/* //todo (new Date().toTimeString() - ResendUserMutation.data.sentAt < 10) */}
      {ResendUserMutation.isPending
        ? <small><LoaderDots /></small>
        : !CanResend
          ? (
            <div className={"flex gap-2 justify-between"}>
              <small className={"text-accent"}>email sent </small>
              <small className={"px-4"}>send again in {30 - DiffInSecond} </small>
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
                  send code again
                </small>
              </button>
            </>
          )}
    </>
  )
}