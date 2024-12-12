import { UserSigninMutationFn } from "@/lib/userMutateOptions";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { useRouteContext, useRouter } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-form-adapter";
import { UserSigninMutationSchema } from "../../../../schema/user";
import { MdEmail } from "react-icons/md";
import { FaTimes } from "react-icons/fa";
import { BiCheck } from "react-icons/bi";
import { GiCogLock } from "react-icons/gi";
import { TfiEmail } from "react-icons/tfi";
import { useTranslation } from "react-i18next";

const SignIn = () => {
  const { i18n: { language } } = useTranslation()


  const dispatch = useRouteContext({
    from: "/user/_user", select(search) {
      return search.userState![1]!
    },
  })
  const UserSigninMutation = useMutation({
    mutationFn: UserSigninMutationFn,
    onSuccess: (user) => {
        dispatch(old => old.login(user))
    },
  })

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
      // onChangeAsync: async ({ value }) => {
      // setString(value.string)
      // return undefined

      // },
      onChangeAsyncDebounceMs: 500,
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
                  <TfiEmail className="text-2xl md:text-3xl shrink-0" />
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
                    {field.state.meta.isTouched && field.state.meta.errors.length ? (
                      <em>
                        <FaTimes className="unchecked fill-red-300 text-lg pointer-events-none" />
                      </em>
                    ) : (
                      <BiCheck className="checked fill-green-500 text-2xl pointer-events-none" />
                    )}
                  </div>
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
                    {field.state.meta.isTouched && field.state.meta.errors.length ? (
                      <em>
                        <FaTimes className="unchecked fill-red-300 text-lg pointer-events-none" />
                      </em>
                    ) : (
                      <BiCheck className="checked fill-green-500 text-2xl pointer-events-none" />
                    )}
                  </div>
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
                    <small className='rounded p-0.5'>log in</small>
                  )}
                </button>
                {/* <button type="reset" onClick={() => form.reset()}>
                Reset
              </button> */}
              </>
            )}
          />
        </div>
        <div>
          <strong className={"err"}>
            {UserSigninMutation.isError && UserSigninMutation.error.message}
          </strong>
        </div>

      </form>
    </div>
  )
}

export default SignIn