import { UserSigninMutationFn } from "@/lib/userQueries/userMutateOptions";
import { useForm } from "@tanstack/react-form";
import { Link, useRouteContext } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-form-adapter";
import { UserSigninMutationSchema } from "../../../../schema/user";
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
import { updateUser } from "@/lib/user";
import { useMutation } from "@tanstack/react-query";
import LoaderDiv from "@/components/loadersMaterials/LoaderDiv";

const SignIn = () => {
  const { i18n: { language } } = useTranslation()

  const StayInState = useState(false)


  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const UserSigninMutation = useMutation({
    mutationFn: UserSigninMutationFn,
    onSuccess: (userInfo) => {
      dispatch!(old => updateUser(old).login(userInfo, StayInState[0]))
    },
    onError(error, variables) {
      console.log("🚀 ~ onError ~ error:", error)
      if (error?.cause === "unverified")
        dispatch!(old => updateUser(old).verify({
          rental_history: {
            booksRead: [],
            booksReading: []
          },
          rentingStats: {
            concurrentRentes: 0,
            rentsInPeriod: 0
          },
          email: variables.email, token: "",
          addresses: { list: [] }
        }))
    },
  })
  console.log('user', user)

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      await UserSigninMutation.mutateAsync(value)
    },
    validators: {
      onChange: UserSigninMutationSchema,
    },
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })

  const [ShowPassword, setShowPassword] = useState(false)


  return (
    <Section noWrap noBorder title={"sign in"} icon={
      <GiArchiveRegister />
    } >
      <div className={"flex flex-col gap-2 items-center"}>
        <h3 >welcome back!</h3>
        <span >sign in to continue your reading journey.</span>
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
        <div className=' bg-primary even:[&>*]:bg-background even:[&>*]:rounded-lg flex flex-col gap-2  py-1 px-2 rounded-lg'>
          <form.Field
            name="email"
            validators={{
              onChange: UserSigninMutationSchema.shape.email,
              onBlur: UserSigninMutationSchema.shape.email
            }}
            children={(field) => {
              return (
                <label htmlFor="email" className="flex gap-3 items-center p-2" >
                  <TfiEmail className="text-2xl fill-white md:text-3xl shrink-0" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex justify-between items-baseline">
                      <small>
                        Email:
                      </small>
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
                      className='bg-transparent w-full text-start'
                    />
                    <em className={"err"}>{field.state.meta.isDirty && field.state.meta.errorMap.onBlur?.valueOf()} </em>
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
              onChange: UserSigninMutationSchema.shape.password,
              onBlur: UserSigninMutationSchema.shape.password,
            }}
            children={(field) => {
              return (
                <label htmlFor="password" className="flex gap-3 items-center p-2" >
                  <MdPassword className="text-2xl md:text-3xl shrink-0 fill-white" />
                  <div className={"flex flex-col grow relative"}>
                    <small>
                      Password:
                    </small>
                    <input
                      type={ShowPassword ? 'text' : 'password'}
                      placeholder='password...'
                      autoComplete={"current-password"}
                      id={"password"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='bg-transparent w-full text-start '
                    />
                    <button type="button" tabIndex={-1} className="absolute right-0 top-1/2 " onClick={(e) => {
                      setShowPassword((e) => !e)
                    }}>
                      {ShowPassword
                        ? <BiShow />
                        : <BsEyeSlash />}
                    </button>
                    <em className={"err"}>{field.state.meta.isDirty && field.state.meta.errorMap.onBlur?.valueOf()} </em>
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
                forgot password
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
                  className={"self-center mt-6 px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
                  type="submit" disabled={!canSubmit}>
                  {isSubmitting ? (
                    <LoaderDiv loader={"dots"} />
                  ) : (
                    <strong className='rounded p-0.5 underline'>
                      sign in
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
              dispatch!(old => updateUser(old).visitor())
            }}>
            <small>
              dont have an account ?
            </small>
          </button>
        </div>


      </form>
      {UserSigninMutation.isError ? (
        <div className={"flex flex-col py-2 my-6"}>
          <small>
            error :
          </small>
          <ErrorC error={UserSigninMutation.error} />
        </div>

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
          keep me logged in.
        </span>
        <small>
          check only if using a personal device.
        </small>
      </div>
    </Checkbox>
  )
}