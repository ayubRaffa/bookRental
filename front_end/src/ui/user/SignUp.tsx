import { useForm } from "@tanstack/react-form"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { BiCheck, BiShow, BiUser } from "react-icons/bi"
import { CiMail } from "react-icons/ci"
import { FaPassport, FaTimes, FaTruckLoading } from "react-icons/fa"
import { GiArchiveRegister, GiCogLock } from "react-icons/gi"
import { z } from "zod"
import { password, userMutationSchema } from "../../../../schema/user"
// import { signUpMutationFn } from "@/lib/userMutateOptions"
import { useRouteContext } from "@tanstack/react-router"
import { MdEmail, MdPassword } from "react-icons/md"
import { BsEyeSlash } from "react-icons/bs"
import { SignUpMutationFn, useReactMutation } from "@/lib/userMutateOptions"
import { useTranslation } from "react-i18next"
import { useEffect, useState } from "react"
import { Section } from "@/components/Section"
import { Features } from "../ServiceFeatures"
import LoaderDots from "@/components/loadersMaterials/LoaderDots"

const SignUp = () => {
  // const navigate = useNavigate()
  // const router = useRouter()
  const { i18n: { language } } = useTranslation()

  const [user, dispatch] = useRouteContext({
    from: '/user/_user',
    select(search) {
      return search.userState!
    },
  })

  const saveUserMutation = useReactMutation({
    mutationFn: SignUpMutationFn,
    onSuccess: (data) => {
      if (data) {
        if (dispatch)
          dispatch(old => old.verifying({ email: data.email, token: null, memberShipStatus: "inactive", role: "user", subscription: null }))
      }
    },
    onSettled(data, error, variables, context) {
      console.log("🚀 ~ onSettled ~ error:", error)
      console.log("🚀 ~ onSettled ~ variables:", variables)
      console.log("🚀 ~ onSettled ~ context:", context)
      console.log('data', data)
    },

  })
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      userLang: language || "fr"
    },
    onSubmit: async ({ value: { email, password, userLang } }) => {
      await saveUserMutation.mutateAsync({ email, password, userLang })
    },

    validators: {
      onChange: userMutationSchema.merge(z.object({ confirmPassword: password }))
        .superRefine(({ confirmPassword, password }, ctx) => {
          if (confirmPassword !== password) {
            ctx.addIssue({
              code: "custom",
              message: "The passwords did not match",
              path: ['confirmPassword']
            });
          }
        }),
      // onBlur: userMutationSchema.merge(z.object({ confirmPassword: password }))
      //   .superRefine(({ confirmPassword, password }, ctx) => {
      //     if (confirmPassword !== password) {
      //       ctx.addIssue({
      //         code: "custom",
      //         message: "The passwords did not match",
      //         path: ['confirmPassword']
      //       });
      //     }
      //   }),
      // onChangeAsync: async ({ value }) => {
      // setString(value.string)
      // return undefined

      // },
    },
    // asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })
  const [ShowPassword, setShowPassword] = useState(false)

  return (
    <Section noWrap noBorder title={"sign Up"} icon={
      <GiArchiveRegister />
    } >
      <div className={"md:max-w-md md:min-w-[40rem]  mx-auto"}>
        <div className={"flex flex-col gap-2 items-center"}>
          <h3 >unlock Endless Stories!</h3>
          <span >your gateway to a word of books, delivered to your door.</span>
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
            sign up and embark
          </small>
          <div className='bg-primary  flex flex-col gap-2  py-1 px-2 rounded-lg'>
            <form.Field
              name="email"
              validators={{
                onBlur: userMutationSchema.shape.email
              }}
              children={(field) => {
                return (
                  <label htmlFor="email" className="flex gap-3 items-center p-2 " >
                    <BiUser className="text-2xl md:text-3xl shrink-0 fill-white" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex justify-between items-baseline">
                        <small>
                          Email:
                        </small>
                      </div>
                      <input
                        type="email"
                        placeholder='email...'
                        id={"email"}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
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
                onBlur: userMutationSchema.shape.password
              }}
              children={(field) => {
                return (
                  <label htmlFor="password" className="flex gap-3 items-center p-2 rounded bg-background" >
                    <MdPassword className="text-2xl md:text-3xl shrink-0 fill-white" />

                    <div className={"flex flex-col grow relative"}>
                      <small>
                        Password:
                      </small>
                      <input
                        type={ShowPassword ? 'text' : 'password'}
                        placeholder='password...'
                        id={"password"}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className=' bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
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

                onBlurListenTo: ["password"],
                onChangeListenTo: ["password"]
              }}
              children={(field) => {
                return (
                  <label htmlFor="confirmPassword" className="flex gap-3 items-center p-2  rounded-lg" >
                    <MdPassword className="text-2xl md:text-3xl shrink-0 fill-white" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex justify-between items-baseline">
                        <small>
                          confirmPassword:
                        </small>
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
                        className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
                      />
                      <em className={"err"}>{field.state.meta.isTouched && field.state.meta.errorMap.onBlur?.toString()} </em>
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
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <button
                className={"self-center mt-6 px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
                type="submit" disabled={!canSubmit}>
                {isSubmitting ? (
                  <LoaderDots />
                ) : (
                  <strong className='rounded p-0.5 underline'>join now</strong>
                )}
              </button>
            )}
          />

        </form>

        {saveUserMutation.isError ? (
          <div className={"flex flex-col py-2"}>
            <small>
              error :
            </small>
            <em className={"err"}>
              {saveUserMutation.error.message}!
            </em>
          </div>

        ) : <></>}

      </div>
    </Section>
  )
}

export default SignUp