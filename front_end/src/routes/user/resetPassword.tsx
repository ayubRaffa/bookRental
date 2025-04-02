import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { Section } from "@/components/Section"
import { useForm } from "@tanstack/react-form"
import { useRouteContext } from "@tanstack/react-router"
import { useMutation } from "@tanstack/react-query"
import { userMutationSchema } from "../../../../schema/user"
import { UserResetPassMutationFn } from "@/lib/userQueries/userMutateOptions"
import { newUserData } from "@/lib/user"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { useState } from "react"
import { BiCheck, BiShow, BiUser } from "react-icons/bi"
import { FaTimes } from "react-icons/fa"
import { MdPassword } from "react-icons/md"
import { BsEyeSlash } from "react-icons/bs"
import { ErrorC } from "@/components/errs/ErrorC"
import { RiLockPasswordFill } from "react-icons/ri"
import { Features } from '@/ui/ServiceFeatures'
import { useNavigate } from '@tanstack/react-router'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { RememberMe } from '@/ui/user/SignIn'
import { useTranslation } from 'react-i18next'

export const Route = createFileRoute('/user/resetPassword')({
  beforeLoad({ context: { userState } }) {
    if (userState[0].status === "loggedIn")
      throw redirect({
        to: '/user/account',
        replace: true,

      })
  },
  component: C,
})


function C() {
  const { t } = useTranslation(["user", "translation"])
  const navigate = useNavigate()
  const dispatch = useRouteContext({
    from: '__root__',
    select(search) {
      return search.userState[1]!
    },
  })
  const UserResetPassMutation = useMutation({
    mutationFn: UserResetPassMutationFn,
    onSuccess: (data) => {
      if (data) {
        dispatch(old => newUserData(old).verify({
          email: data.email,
          addresses: { list: [], active_address: "" },
          rental_history: [],
          loginMethod: "password",
          role: "user"
        }))
      }
    },
  })

  const [ShowPassword, setShowPassword] = useState(false)
  const StayInState = useState(true)


  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async ({ value: { email, password } }) => {
      await UserResetPassMutation.mutateAsync({ email, password, stayLoggedIn: StayInState[0] })
    },
    validatorAdapter: zodValidator()
  })

  return (
    <Section noWrap noBorder title={"password reset"} icon={
      <RiLockPasswordFill />
    } >
      <div className={"flex flex-col gap-2 items-center"}>
        <h3 >
          {
            t("header.resetPass")
          }
        </h3>
        <span className={"text-center"}>
          {
            t("subHeader.resetPass")
          }
        </span>
      </div>
      <Features opacity={'75%'} />

      <form
        className={"flex flex-col gap-4"}
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <small className={"px-3"}>
          {
            t("resetPassword.enterEmailAndPass")
          }
        </small>
        <div className='bg-primary even:[&>*]:bg-background even:[&>*]:rounded-lg flex flex-col gap-2  py-1 px-2 rounded-lg'>
          <form.Field
            name="email"
            validators={{
              onBlur: userMutationSchema.shape.email,
              onChange: userMutationSchema.shape.email,
            }}
            children={(field) => {
              return (
                <label htmlFor="email" className="flex gap-3 items-center p-2 " >
                  <BiUser className="text-2xl md:text-3xl shrink-0 fill-white" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex gap-2 items-baseline">
                      <small>
                        {
                          t("email")
                        }
                      </small>
                      <small>:</small>
                    </div>
                    <input
                      type="email"
                      placeholder='email...'
                      autoComplete={"email"}
                      id={"email"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='bg-transparent w-full text-start '
                    />
                    <em className={"err"}>{field.state.meta.isTouched && field.state.meta.errorMap.onBlur?.valueOf()} </em>
                  </div>
                  {!field.state.meta.isTouched ? (
                    <div></div>
                  ) :
                    field.state.meta.errorMap.onChange?.valueOf() ? (
                      <FaTimes className="unchecked fill-destructive text-lg pointer-events-none" />
                    ) : (
                      <BiCheck className="checked fill-valid text-2xl pointer-events-none" />
                    )}
                </label>
              )
            }}
          />
          <form.Field
            name="password"
            validators={{
              onBlur: userMutationSchema.shape.password,
              onChange: userMutationSchema.shape.password
            }}
            children={(field) => {
              return (
                <label htmlFor="password" className="flex gap-3 items-center p-2 rounded " >
                  <MdPassword className="text-2xl md:text-3xl shrink-0 fill-white" />

                  <div className={"flex flex-col grow relative"}>
                    <div className={"flex gap-2"}>
                      <small>
                        {
                          t("resetPassword.newPass")
                        }
                      </small>
                      <small>:</small>
                    </div>
                    <input
                      type={ShowPassword ? 'text' : 'password'}
                      placeholder='password...'
                      autoComplete={"new-password"}
                      id={"password"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className=' bg-transparent w-full text-start '
                    />
                    <button type="button" tabIndex={-1} className="absolute right-0 top-1/2 " onClick={(e) => {
                      setShowPassword((e) => !e)
                    }}>
                      {ShowPassword
                        ? <BiShow />
                        : <BsEyeSlash />}
                    </button>
                    <em className={"err"}>{field.state.meta.isTouched && field.state.meta.errorMap.onBlur?.valueOf()} </em>
                  </div>
                  {!field.state.meta.isTouched ? (
                    <div></div>
                  ) :
                    field.state.meta.errorMap.onChange?.valueOf() ? (
                      <FaTimes className="unchecked fill-destructive text-lg pointer-events-none" />
                    ) : (
                      <BiCheck className="checked fill-valid text-2xl pointer-events-none" />
                    )}
                </label>
              )
            }}
          />
          <form.Field
            name="confirmPassword"
            validators={{
              // onBlurListenTo: ["password"],
              onChangeListenTo: ["password"],
              onChange: ({ value, fieldApi }) => {
                if (value !== fieldApi.form.getFieldValue("password"))
                  return 'passwords d not match'
                return undefined
              },
              onBlur: ({ value, fieldApi }) => {
                if (value !== fieldApi.form.getFieldValue("password"))
                  return 'passwords d not match'
                return undefined
              }
            }}
            children={(field) => {
              return (
                <label htmlFor="confirmPassword" className="flex gap-3 items-center p-2  rounded-lg" >
                  <MdPassword className="text-2xl md:text-3xl shrink-0 fill-white" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex justify-between items-baseline">
                      <small>
                        {
                          t("resetPassword.repeatNewPassword")
                        }
                      </small>
                      <small>:</small>
                    </div>
                    <input
                      type={ShowPassword ? 'text' : 'password'}
                      placeholder='confirmPassword...'
                      autoComplete="new-password"
                      id={"confirmPassword"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='bg-transparent w-full text-start '
                    />
                    <em className={"err"}>{field.state.meta.isTouched && field.state.meta.errorMap.onBlur?.valueOf()} </em>
                  </div>
                  {!field.state.meta.isTouched ? (
                    <div></div>
                  ) :
                    field.state.meta.errorMap.onChange?.valueOf() ? (
                      <FaTimes className="unchecked fill-destructive text-lg pointer-events-none" />
                    ) : (
                      <BiCheck className="checked fill-valid text-2xl pointer-events-none" />
                    )}
                </label>
              )
            }}
          />
          {/*  /* //todo terms & policies  */}
        </div>
        {/* <em className={"text-xs px-8 py-4"}>
          {APP_INFO.name} users your personal information to create your account, communicate with you, process your transactions with us,
          and provide you with our products and services. by continuing, you agree to our
          <DefaultDialog name={"Terms of use"} />
          and
          <DefaultDialog name={"Privacy policy"} />
        </em> */}
        <div className="flex items-center justify-between py-2">
          <RememberMe StayInState={StayInState} reverse />
          <Link to={"/user/account"} className={"text-accent underline"}>
            <small>
              {
                t("emailVerification.rollBack")
              }
            </small>
          </Link>
        </div>
        <div className={"flex flex-col items-center gap-2"}>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <button
                className={"self-center mt-6 primaryBtn"}
                type="submit" disabled={!canSubmit}>
                {isSubmitting ? (
                  <LoaderDiv loader={"dots"} />
                ) : (
                  <strong className='rounded p-0.5 underline'>
                    {
                      t("translation:send")
                    }
                  </strong>
                )}
              </button>
            )}
          />
          <button
            className={"underline text-accent"}
            onClick={() => {
              dispatch!(old => newUserData(old).visitor())
              navigate({ to: "/user/account" })
            }}>
            <small>
              {
                t("dontHaveAccount")
              }
            </small>
          </button>
        </div>

      </form>

      {
        UserResetPassMutation.isError ? (
          <ErrorC error={UserResetPassMutation.error} reset={UserResetPassMutation.reset} />
        ) : <></>
      }

    </Section >
  )
}