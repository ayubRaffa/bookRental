import { useForm } from "@tanstack/react-form"
import { useRouteContext, useRouter } from "@tanstack/react-router"
import { userMutationSchema, verifyUserMutationSchema } from "../../../../schema/user"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { useMutation } from "@tanstack/react-query"
import { BiUser } from "react-icons/bi"
import { VerifyUserMutationFn } from "@/lib/userMutateOptions"

const Verify = () => {
  const router = useRouter()
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const verifyUserMutation = useMutation({
    mutationFn: VerifyUserMutationFn,
    onSuccess: (user) => {
      if (user) {
        if (dispatch)
          dispatch((e) => {
            return e.auth.login(user)
          })
        router.invalidate()
      }
    }
  })
  const form = useForm({
    defaultValues: {
      email: user!.auth.userInfo!.email,
      verificationCode: ""
    },
    onSubmit: async ({ value }) => {
      verifyUserMutation.mutate(value)
    },

    validators: {
      onChange: verifyUserMutationSchema,
      onChangeAsync: async ({ value }) => {
        verifyUserMutation.mutate(value)
        return undefined
      },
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
                      className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
                    />
                  </div>
                  {field.state.meta.isTouched && field.state.meta.errors.length ? (
                    <em>{field.state.meta.errors.join(',')}</em>
                  ) : null}
                  {field.state.meta.isValidating ? 'Validating...' : null}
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
                    <small className='rounded p-0.5'>search</small>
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

export default Verify