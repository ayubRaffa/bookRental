import { useForm } from "@tanstack/react-form"
import { useMutation } from "@tanstack/react-query"
import { useNavigate, useRouter } from "@tanstack/react-router"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { BiCheck, BiUser } from "react-icons/bi"
import { CiMail } from "react-icons/ci"
import { FaTimes } from "react-icons/fa"
import { GiCogLock } from "react-icons/gi"
import { z } from "zod"
import { password, userMutationSchema } from "../../../../schema/user"
// import { signUpMutationFn } from "@/lib/userMutateOptions"
import { useRouteContext } from "@tanstack/react-router"
import { MdEmail } from "react-icons/md"
import { SignUpMutationFn } from "@/lib/userMutateOptions"

const SignUp = () => {
  const navigate = useNavigate()
  const router = useRouter()
  const dispatch = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[1]!
    },
  })

  const saveUserMutation = useMutation({
    mutationFn: SignUpMutationFn,
    onSuccess: (data) => {
      if (data.status === "code_sent") {
        dispatch((e) => {
          return e.auth.verifying({ email: data.email, token: null })
        })
        router.invalidate()
      }
    },
  })
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      userLang: "ar"
    },
    onSubmit: async ({ value: { email, password, userLang } }) => {
      saveUserMutation.mutate({ email, password, userLang })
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
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })
  return (
    <div className='basis-full'>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className=' bg-secondary flex justify-between gap-2 items-center py-1 px-2 rounded-lg'>
          <form.Field
            name="email"
            children={(field) => {
              return (
                <label htmlFor="email" className="flex gap-3 items-center p-2" >
                  <MdEmail className="text-2xl md:text-3xl shrink-0" />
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
                  {field.state.meta.isTouched && field.state.meta.errors.length ? (
                    <em>
                      <FaTimes className="unchecked fill-red-300 text-lg pointer-events-none" />
                    </em>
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
                  <GiCogLock className="text-2xl md:text-3xl shrink-0" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex justify-between items-baseline">
                      <small>
                        Password:
                      </small>
                    </div>
                    <input
                      type="password"
                      placeholder='password...'
                      id={"password"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
                    />
                  </div>
                  {field.state.meta.isTouched && field.state.meta.errors.length ? (
                    <em>
                      <FaTimes className="unchecked fill-red-300 text-lg pointer-events-none" />
                    </em>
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
                  <BiUser className="text-2xl md:text-3xl shrink-0" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex justify-between items-baseline">
                      <small>
                        confirmPassword:
                      </small>
                    </div>
                    <input
                      type="password"
                      placeholder='confirmPassword...'
                      id={"confirmPassword"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
                    />
                  </div>
                  {field.state.meta.isTouched && field.state.meta.errors.length ? (
                    <em>
                      <FaTimes className="unchecked fill-red-300 text-lg pointer-events-none" />
                    </em>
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