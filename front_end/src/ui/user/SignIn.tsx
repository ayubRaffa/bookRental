import { UserSigninMutationFn } from "@/lib/userQueries/userMutateOptions";
import { useForm } from "@tanstack/react-form";
import { Link, useRouteContext } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-form-adapter";
import { email, password } from "../../../../schema/user";
import { MdPassword } from "react-icons/md";
import { FaTimes } from "react-icons/fa";
import { BiCheck, BiShow } from "react-icons/bi";
import { GiArchiveRegister } from "react-icons/gi";
import { TfiEmail } from "react-icons/tfi";
import { useTranslation } from "react-i18next";
import Checkbox from "@/components/CheckBox";
import { useState } from "react";
import { Section } from "@/components/Section";
import { BsEyeSlash } from "react-icons/bs";
import { Features } from "../ServiceFeatures";
import { ErrorC } from "@/components/errs/ErrorC";
import { newUserData } from "@/lib/user";
import { useMutation } from "@tanstack/react-query";
import LoaderDiv from "@/components/loadersMaterials/LoaderDiv";
import { SigningWithGoogle } from "./SocialSigning";
import { t } from "i18next";



const SignIn = () => {
  const { i18n: { language }, t } = useTranslation(["user"])

  const StayInState = useState(true)


  const [, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const UserSigninMutation = useMutation({
    mutationFn: UserSigninMutationFn,
    onSuccess: (userInfo) => {
      dispatch!(old => newUserData(old).login(userInfo, StayInState[0]))
    },
    onError(error, variables) {
      // console.log("🚀 ~ onError ~ error:", error)
      if (error?.cause === "unverified")
        dispatch!(old => newUserData(old).verify({
          rental_history: [],
          loginMethod: "password",
          rentingStats: {
            concurrentRentes: 0,
            rentsInPeriod: 0
          },
          email: variables.email,
          addresses: { list: [] },
          role: "user"
        }))
    },
  })
  // console.log('user', user)

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await UserSigninMutation.mutateAsync({ ...value, stayLoggedIn: StayInState[0] })
    },
    // validators: {
    //   onChange: UserSigninMutationSchema,
    // },
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })

  const [ShowPassword, setShowPassword] = useState(false)


  return (
    <Section noWrap noBorder title={"sign in"} icon={
      <GiArchiveRegister />
    } >
      <div className={"flex flex-col gap-2 items-center"}>
        <h3 >{
          t("header")
        }</h3>
        <span >{
          t("user:subHeader")
        }</span>
      </div>
      <Features opacity={'75%'} />
      <SigningWithGoogle />
      <div className="overflow-visible h-0 border-t my-8 text-center">
        <span className={"inline-block -translate-y-1/2 bg-background px-4 opacity-75"}>
          {
            t("or")
          }
        </span>
      </div>
      <form
        className={"flex flex-col gap-4"}
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className=' bg-primary even:[&>*]:bg-background  even:[&>*]:rounded-lg flex flex-col gap-2  py-1 px-2 rounded-lg'>
          <form.Field
            name="email"
            validators={{
              onChange: email,
              onBlur: email
            }}
            children={(field) => {
              return (
                <label htmlFor="email" className="flex items-center gap-3 p-2" >
                  <TfiEmail className="fill-white md:text-3xl shrink-0 text-2xl" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex gap-2 items-baseline ">
                      <small>
                        {
                          t("email")
                        }
                      </small>
                      <small>:</small>
                    </div>
                    <input
                      type="email"
                      autoComplete="email"
                      placeholder='email...'
                      id={"email"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='text-start w-full bg-transparent'
                    />
                    <em className={"err"}>
                      {field.state.meta.isTouched && field.state.meta.errorMap.onBlur?.toString()
                        && t(field.state.meta.errorMap.onBlur?.toString() || "", "email not valid")}
                    </em>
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
              onChange: password,
              onBlur: password,
            }}
            children={(field) => {
              return (
                <label htmlFor="password" className="flex items-center gap-3 p-2" >
                  <MdPassword className="md:text-3xl shrink-0 fill-white text-2xl" />
                  <div className={"flex flex-col grow relative"}>
                    <div className={"flex gap-2"}>
                      <small>
                        {
                          t("password")
                        }
                      </small>
                      <small>:</small>
                    </div>
                    <input
                      type={ShowPassword ? 'text' : 'password'}
                      placeholder='password...'
                      autoComplete={"current-password"}
                      id={"password"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='text-start  w-full bg-transparent'
                    />
                    <button type="button" tabIndex={-1} className="top-1/2  absolute right-0" onClick={() => {
                      setShowPassword((e) => !e)
                    }}>
                      {ShowPassword
                        ? <BiShow />
                        : <BsEyeSlash />}
                    </button>
                    <em className={"err"} >
                      {field.state.meta.isTouched && field.state.meta.errorMap.onBlur?.toString()
                        && t(field.state.meta.errorMap.onBlur?.toString() || "", "password not strong enough")}
                    </em>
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
          <div className="flex items-center justify-between py-2">
            <RememberMe StayInState={StayInState} reverse />
            <Link to={"/user/resetPassword"} className={"text-accent underline"}>
              <small>
                {
                  t("forgotPassword")
                }
              </small>
            </Link>
          </div>
        </div>
        <div className={"flex flex-col items-center gap-2"}>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <button
                  className={"self-center mt-6 primaryBtn"}
                  type="submit" disabled={!canSubmit}>
                  {isSubmitting ? (
                    <LoaderDiv loader={"dots"} />
                  ) : (
                    <strong className='rounded p-0.5 underline'>
                      {
                        t("user:signIn")
                      }
                    </strong>
                  )}
                </button>
                {/* <button type="reset" onClick={() => form.reset()}>
                    Reset
                  </button> */}
              </>
            )}
          />
          <button
            className={"underline text-accent"}
            onClick={() => {
              dispatch!(old => newUserData(old).visitor())
            }}>
            <small>
              {
                t("dontHaveAccount")
              }
            </small>
          </button>
        </div>


      </form>
      {UserSigninMutation.isError ? (
        <ErrorC error={UserSigninMutation.error} reset={UserSigninMutation.reset} />
      ) : <></>}
    </Section>
  )
}

export default SignIn


export function RememberMe({ StayInState, reverse }: { reverse?: boolean, StayInState: [boolean, React.Dispatch<React.SetStateAction<boolean>>] }) {

  return (
    <Checkbox
      onChange={() => {
        StayInState[1](e => !e)
      }}
      active={StayInState[0]}
      styles={reverse ? "flex-row-reverse" : "flex-row"}
    >
      <div className={"flex flex-col"}>
        <span className={"text-sm"}>
          {
            t("user:rememberMe")
          }
        </span>
        <small>
          {
            t("user:checkOnlyIfPersonal")
          }
        </small>
      </div>
    </Checkbox>
  )
}