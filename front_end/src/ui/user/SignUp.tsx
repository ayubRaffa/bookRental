import { useForm } from "@tanstack/react-form"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { BiCheck, BiShow, BiUser } from "react-icons/bi"
import { FaTimes } from "react-icons/fa"
import { GiArchiveRegister } from "react-icons/gi"
import { email, password } from "../../../../schema/user"
// import { signUpMutationFn } from "@/lib/userMutateOptions"
import { useRouteContext } from "@tanstack/react-router"
import { MdPassword } from "react-icons/md"
import { BsEyeSlash } from "react-icons/bs"
import { SignUpMutationFn } from "@/lib/userQueries/userMutateOptions"
import { Trans, useTranslation } from "react-i18next"
import { useState } from "react"
import { Section } from "@/components/Section"
import { Features } from "../ServiceFeatures"
import { ErrorC } from "@/components/errs/ErrorC"
import { newUserData } from "@/lib/user"
import { useMutation } from "@tanstack/react-query"
import { APP_INFO } from "../../../../utils/constants"
import LoaderDiv from "@/components/loadersMaterials/LoaderDiv"
import { DefaultDialog } from "@/components/dialogs/DefaultDialog"
// import { t } from "i18next"
import { SigningWithGoogle } from "./SocialSigning"



const SignUp = () => {

  const { i18n: { language }, t } = useTranslation(["user"])



  const dispatch = useRouteContext({
    from: '__root__',
    select(search) {
      return search.userState[1]!
    },
  })

  const saveUserMutation = useMutation({
    mutationFn: SignUpMutationFn,
    onSuccess: (data) => {
      if (data) {
        dispatch(old => newUserData(old).verify({
          email: data.email,
          rental_history: [],
          rentingStats: {
            concurrentRentes: 0,
            rentsInPeriod: 0
          },
          addresses: { list: [] },
          loginMethod: "password",
          role: "user"
        }))
      }
    },

  })
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async ({ value: { email, password } }) => {
      await saveUserMutation.mutateAsync({ email, password, userLang: language || "fr" })
    },
    validatorAdapter: zodValidator()
  })
  const [ShowPassword, setShowPassword] = useState(false)

  return (
    <Section noWrap noBorder title={"sign Up"} icon={
      <GiArchiveRegister />
    } >
      <div className={"flex flex-col gap-2 items-center"}>
        <h3 >unlock Endless Stories!</h3>
        <span className={"text-center"}>your gateway to a word of books, delivered to your door.</span>
      </div>
      <Features opacity={'75%'} />
      <SigningWithGoogle />
      <div className="overflow-visible h-0 border-t my-8 text-center">
        <span className={"inline-block -translate-y-1/2 bg-background px-4 opacity-75"}>
          Or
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
        <div className='bg-primary even:[&>*]:bg-background even:[&>*]:rounded-lg flex flex-col gap-2  py-1 px-2 rounded-lg'>
          <form.Field
            name="email"
            validators={{
              onBlur: email,
              onChange: email,
            }}
            children={(field) => {
              return (
                <label htmlFor="email" className="flex gap-3 items-center p-2 " >
                  <BiUser className="text-2xl md:text-3xl shrink-0 fill-white" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex gap-2 items-baseline ">
                      <small>
                        {
                          t("user:email")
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
              onBlur: password,
              onChange: password
            }}
            children={(field) => {
              return (
                <label htmlFor="password" className="flex gap-3 items-center p-2 rounded " >
                  <MdPassword className="text-2xl md:text-3xl shrink-0 fill-white" />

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
                      autoComplete={"new-password"}
                      id={"password"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className=' bg-transparent w-full text-start '
                    />
                    <button type="button" tabIndex={-1} className="absolute right-0 top-1/2 " onClick={() => {
                      setShowPassword((e) => !e)
                    }}>
                      {ShowPassword
                        ? <BiShow />
                        : <BsEyeSlash />}
                    </button>
                    <em className={"err"}>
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
          <form.Field
            name="confirmPassword"
            validators={{
              // onBlurListenTo: ["password"],
              onChangeListenTo: ["password"],
              onChange: ({ value, fieldApi }) => {
                if (value !== fieldApi.form.getFieldValue("password"))
                  return t("user:passWordNoMatch", 'passwords do not match')
                return undefined
              },
              onBlur: ({ value, fieldApi }) => {
                if (value !== fieldApi.form.getFieldValue("password"))
                  return t("user:passWordNoMatch", 'passwords do not match')
                return undefined
              }
            }}
            children={(field) => {
              return (
                <label htmlFor="confirmPassword" className="flex gap-3 items-center p-2  rounded-lg" >
                  <MdPassword className="text-2xl md:text-3xl shrink-0 fill-white" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex gap-2 items-baseline">
                      <small>
                        {
                          t("repeatPassword")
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
        <em className={"text-xs px-8 py-4 text-current"}>
          {
            t("policy", { name: "APP_INFO.name" })
          }
          <DefaultDialog name={"Terms of use"} />
          {t("and")}
          <DefaultDialog name={"Privacy policy"} />
        </em>
        <div className={"flex flex-col items-center gap-2"}>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <button
                className={"self-center mt-6 primaryBtn"}
                type="submit"
                disabled={!canSubmit}>
                {isSubmitting ? (
                  <LoaderDiv loader={"dots"} />
                ) : (
                  <strong className='rounded p-0.5 underline'>
                    {
                    t("joinNow")
                    }
                  </strong>
                )}
              </button>
            )}
          />
          <button
            className={"underline text-accent"}
            onClick={() => {
              dispatch!(old => newUserData(old).logout())
            }}>
            <small>
              {
              t("haveAnAccount")
              }
            </small>
          </button>
        </div>

      </form>

      {saveUserMutation.isError ? (
        <ErrorC error={saveUserMutation.error} reset={saveUserMutation.reset} />
      ) : <></>}

    </Section>
  )
}

export default SignUp



