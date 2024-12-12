import { useForm } from "@tanstack/react-form"
import { useRouteContext, useRouter } from "@tanstack/react-router"
import { userMutationSchema, verifyUserMutationSchema } from "../../../../schema/user"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { useMutation } from "@tanstack/react-query"
import { BiUser } from "react-icons/bi"
import { ResendUserMutationFn, VerifyUserMutationFn } from "@/lib/userMutateOptions"
import { Section } from "@/components/Section"
import { TfiEmail } from "react-icons/tfi"
import { FaThumbsUp } from "react-icons/fa"

const Verify = () => {
  const router = useRouter()
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState!
    },
  })
  const verifyUserMutation = useMutation({
    mutationFn: VerifyUserMutationFn,
    onSuccess: (newUser) => {
      if (dispatch)
        dispatch((e) => {
          return e.login(newUser)
        })
      // user.login(newUser)
      // router.invalidate()

    }
  })
  const ResendUserMutation = useMutation({
    mutationFn: ResendUserMutationFn,
    onSuccess: (newUser) => {

      // user.login(newUser)
      // router.invalidate()

    }
  })


  const form = useForm({
    defaultValues: {
      email: user?.info?.email || "",
      verificationCode: ""
    },
    onSubmit: async ({ value }) => {
      await verifyUserMutation.mutateAsync(value)
    },
    onSubmitInvalid(props) {
      return "lksjfd"
    },
    validators: {
      onChange: verifyUserMutationSchema,
      onChangeAsync: async ({ value }) => {
        if (value.email.length < 7)
          await verifyUserMutation.mutateAsync(value)
        return undefined
      },
    },
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })
  return (
    <Section title={"email verification"} icon={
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
              <span className="px-1 text-sky-500">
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

      </div>
      <form
        className={" py-1 px-2 flex flex-col gap-4 items-stretch"}
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className=' bg-primary flex justify-between gap-2 items-center rounded-lg'>
          <form.Field
            name="verificationCode"
            children={(field) => {
              return (
                <label htmlFor="Code" className="flex gap-3 items-center p-2" >
                  <BiUser className="text-2xl md:text-3xl shrink-0" />
                  <div className={"flex flex-col grow"}>
                    <div className="flex justify-between items-baseline">
                      <small>
                        Code:
                      </small>
                    </div>
                    <input
                      type="text"
                      placeholder='Code...'
                      id={"Code"}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='bg-transparent w-full text-lg text-start md:min-w-60 lg:min-w-80 '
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
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <button type="submit" disabled={!canSubmit}>
                  {isSubmitting ? (
                    <small>...</small>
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
        {/* //todo (new Date().toTimeString() - ResendUserMutation.data.sentAt < 10) */}
        {ResendUserMutation.isSuccess ? <small>email sent</small> : (
          <button
            className={"self-start"}
            onClick={async () => {
              return ResendUserMutation.mutateAsync(user!.info!.email)
            }}
          >
            send again
          </button>
        )}
        <div className="relative">
          <small className="">
            couldn&apos;t find the email?
          </small>
          <small>
            check the spam inbox, then click <span className={"bg"}>&quot;report not spam&quot;</span>
          </small>
        </div>
      </form>
    </Section >
  )
}

export default Verify