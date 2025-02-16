import { newUserData } from "@/lib/user"
import { UserDataUpdateMutationFn } from "@/lib/userQueries/userMutateOptions"
import { useForm } from "@tanstack/react-form"
import { useMutation } from "@tanstack/react-query"
import { useRouteContext } from "@tanstack/react-router"
import { zodValidator } from "@tanstack/zod-form-adapter"
import { useState } from "react"
import { clientUpdateUserMutationSchema } from "../../../schema/user"
import { USER } from "../../../@types/types"
import LoaderDiv from "./loadersMaterials/LoaderDiv"

export function AddUserInfo({ fields }: { fields: (keyof USER["clientUpdate"]) }) {
  const [show, setShow] = useState(false)
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })
  const inputs = {
    phoneNum: { input: "tel", name: "phone number" },
    nickname: { input: "text", name: "name" },
    profile_picture_url: { input: "image", name: "picture" },
    userLang: { input: "text", name: "language" }

  } as const
  const userUpdateMutation = useMutation({
    mutationFn: UserDataUpdateMutationFn,
    onSuccess(data) {
      dispatch!(old => newUserData(old).info(fields, data.newData[fields]))
      setShow(false)

    },

  })
  const form = useForm({
    defaultValues: {
      // phoneNum: user.info?.phoneNum || "",
      // profile_picture_url: user.info?.profile_picture_url || "",
      // nickname: user.info?.nickname || "",
      // userLang: "",
      [fields]: user?.info ? user?.info[fields] : ""

    },
    onSubmit: async ({ value }) => {
      await userUpdateMutation.mutateAsync({ user: value, token: user.info!.token })
    },
    // validators: {
    //   onSubmit: UpdateUserMutationSchema,
    // },
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })

  if (!show) return (
    <>
      {user?.info && user.info![fields] ? (
        <div className={"flex items-center gap-14 justify-between grow"}>
          <em>&quot;
            {user.info![fields]}
            &quot;</em>
          <button className={"underline "} onClick={() => {
            if (user.status === "loggedIn")
              setShow(true)
          }}>
            <em className={"text-accent"}>
              <small>
                update
              </small>
            </em>
          </button>
        </div>
      ) : (
        <button className={"underline "} onClick={() => {
          if (user.status === "loggedIn")
            setShow(true)
        }}>
          <em className={"text-accent"}>
            add+
          </em>
        </button>
      )}
    </>

  )

  return (
    <>
      <form
        className={"flex flex-col gap-4"}
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className=' bg-primary flex gap-2  py-1 px-2 rounded-lg'>
          <form.Field
            name={fields}
            validators={{
              // onChange: UserSigninMutationSchema.shape.email,
              onSubmit: clientUpdateUserMutationSchema.shape[fields]
            }}
            children={(field) => {
              return (
                <label htmlFor={fields} className="flex gap-3 items-center px-2" >
                  <div className={"flex flex-col grow"}>

                    <input
                      type={inputs[fields].input}
                      placeholder='new input'
                      id={fields}
                      name={field.name}
                      value={field.state.value}
                      onBlur={() => {
                        // setShow(false)
                      }}
                      onChange={(e) => field.handleChange(e.target.value)}
                      className='bg-transparent w-full text-start'
                    />
                    {/* <em className={"err"}>{field.state.meta.isDirty && field.state.meta.errorMap.onBlur?.valueOf()} </em> */}
                  </div>
                  {/* {!field.state.meta.isTouched ? (
                    <div></div>
                  ) :
                    field.state.meta.errorMap.onChange?.valueOf() ? (
                      <FaTimes className="unchecked fill-destructive text-lg pointer-events-none" />
                    ) : (
                      <BiCheck className="checked fill-valid text-2xl pointer-events-none" />
                    )} */}
                </label>
              )
            }}
          />

          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <div className={"flex gap-2 items-center"}>
                <button
                  className={""}
                  type="submit" disabled={!canSubmit}>
                  {isSubmitting ? (
                    <LoaderDiv loader={"dots"} accent className={"size-3"} />
                  ) : (
                    <small className='underline'>
                      send
                    </small>
                  )}
                </button>
                <button onClick={() => {
                  setShow(false)
                }}>
                  <small>
                    cancel
                  </small>
                </button>
                {/* <button type="reset" onClick={() => form.reset()}>
                Reset
              </button> */}
              </div>
            )}
          />
        </div>
      </form>
    </>
  )
}