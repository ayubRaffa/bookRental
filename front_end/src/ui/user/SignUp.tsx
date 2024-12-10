import { useForm } from "@tanstack/react-form"
import { useMutation } from "@tanstack/react-query"
import { Navigate, useNavigate, useRouter } from "@tanstack/react-router"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { BiCheck, BiShow, BiUser } from "react-icons/bi"
import { CiMail } from "react-icons/ci"
import { FaPassport, FaTimes } from "react-icons/fa"
import { GiCogLock } from "react-icons/gi"
import { z } from "zod"
import { password, userMutationSchema } from "../../../../schema/user"
// import { signUpMutationFn } from "@/lib/userMutateOptions"
import { useRouteContext } from "@tanstack/react-router"
import { MdEmail, MdPassword } from "react-icons/md"
import { BsEyeSlash } from "react-icons/bs"
import { SignUpMutationFn } from "@/lib/userMutateOptions"
import { useTranslation } from "react-i18next"
import { useEffect, useState } from "react"

const SignUp = () => {
  // const navigate = useNavigate()
  const router = useRouter()
  const { i18n: { language } } = useTranslation()

  const user = useRouteContext({
    from: '/user/_user',
    select(search) {
      return search.userState
    },
  })

  const saveUserMutation = useMutation({
    mutationFn: SignUpMutationFn,
    onSuccess: (data) => {
      if (data) {
        if (user)
          user.verifying({ email: data.email, token: null, memberShipStatus: "inactive", role: "user", subscription: null })
        router.invalidate()
      }
    },
    onSettled(data, error, variables, context) {
      // console.log("🚀 ~ onSettled ~ error:", error)
      // console.log("🚀 ~ onSettled ~ variables:", variables)
      // console.log("🚀 ~ onSettled ~ context:", context)
      // console.log('data', data)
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
    <div className='basis-full'>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className=' bg-seconda ry flex flex-col justify-between gap-2 items-center py-1 px-2 rounded-lg'>
          <form.Field
            name="email"
            children={(field) => {
              return (
                <label htmlFor="email" className="flex gap-3 items-center p-2" >
                  <BiUser className="text-2xl md:text-3xl shrink-0" />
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
                  </div>
                  {!field.state.meta.isTouched ? (
                    <div></div>
                  ) :
                    field.state.meta.errors.length ? (
                      <FaTimes className="unchecked fill-red-300 text-lg pointer-events-none" />
                    ) : (
                      <BiCheck className="checked fill-green-500 text-2xl pointer-events-none" />
                    )}
                </label>
              )
            }}
          />
          <form.Field
            name="password"
            children={(field) => {
              return (
                <label htmlFor="password" className="flex gap-3 items-center p-2" >
                  <MdPassword className="text-2xl md:text-3xl shrink-0" />
                  <div className={"flex flex-col grow relative"}>
                    <div className="flex justify-between items-baseline ">
                      <small>
                        Password:
                      </small>
                    </div>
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
                  </div>
                  {!field.state.meta.isTouched ? (
                    <div></div>
                  ) :
                    field.state.meta.errors.length ? (
                      <FaTimes className="unchecked fill-red-300 text-lg pointer-events-none" />
                    ) : (
                      <BiCheck className="checked fill-green-500 text-2xl pointer-events-none" />
                    )}
                </label>
              )
            }}
          />
          <form.Field
            name="confirmPassword"
            children={(field) => {
              return (
                <label htmlFor="confirmPassword" className="flex gap-3 items-center p-2" >
                  <MdPassword className="text-2xl md:text-3xl shrink-0" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex justify-between items-baseline">
                      <small>
                        confirmPassword:
                      </small>
                    </div>
                    <input
                      type="password"
                      placeholder='confirmPassword...'
                      autoComplete="new-password"
                      id={"confirmPassword"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
                    />
                  </div>
                  {!field.state.meta.isTouched ? (
                    <div></div>
                  ) :
                    field.state.meta.errors.length ? (
                      <FaTimes className="unchecked fill-red-300 text-lg pointer-events-none" />
                    ) : (
                      <BiCheck className="checked fill-green-500 text-2xl pointer-events-none" />
                    )}
                </label>
              )
            }}
          />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <button type="submit" disabled={!canSubmit}>
                  {isSubmitting ? (
                    <small>...</small>
                  ) : (
                    <small className='rounded p-0.5'>sign up</small>
                  )}
                </button>
                {/* <button type="reset" onClick={() => form.reset()}>
                Reset
              </button> */}
              </>
            )}
          />
        </div>

      </form>
    </div>
  )
}

export default SignUp