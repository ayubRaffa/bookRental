import { useRouteContext } from "@tanstack/react-router"
import { USER } from "../../../types"
import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { UserAddAddressMutationFn, UserDataUpdateMutationFn, UserDeleteAdressesMutationFn, UserUpdateAdressesMutationFn } from "@/lib/userQueries/userMutateOptions"
import { newUserData } from "@/lib/user"
import { useForm } from "@tanstack/react-form"
import { zodValidator } from "@tanstack/zod-form-adapter"
import Dialog from "./dialogs/Dialog"
import { BiBuilding, BiCheck, BiStreetView } from "react-icons/bi"
import { z } from "zod"
import { FaTimes } from "react-icons/fa"
import Checkbox from "./CheckBox"
import LoaderDiv from "./loadersMaterials/LoaderDiv"
import { clientUpdateUserMutationSchema } from "../../../schema/user"

export function UpdateAddress({ street1, unit, id }: { street1: string, unit: string, id: string }) {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  const [show, setShow] = useState(false)
  const mutation = useMutation({
    mutationFn: UserUpdateAdressesMutationFn,
    onSuccess(data, variables, context) {
      console.log("🚀 ~ onSuccess ~ variables:", variables)
      dispatch!(old => newUserData(old).updateAdresse({ coords: { ...variables.coords, id }, active_address: active ? variables.active_Address_id : undefined }))
      setShow(false)
    },
  })
  const [active, setActive] = useState(false)
  const form = useForm({
    defaultValues: {
      street1,
      unit,
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync({
        active_Address_id: active ? id : undefined,
        coords: {
          id,
          street1: value.street1,
          unit: value.unit
        },
        token: user.info!.token
      })
    },
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })
  return (
    <>
      <button className={"underline "} onClick={() => {
        // userLocation((coords) => {
        //   localStorage.setItem("coords", JSON.stringify(coords))
        // })
        if (user.status === "loggedIn")
          setShow(true)
      }}>
        <em className={"text-accent"}>
          <small>
            update
          </small>
        </em>
      </button>
      <Dialog show={show} setShow={setShow}>
        <form
          className={"flex flex-col gap-4"}
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
        >
          <span>update address</span>
          <div className='[&_input]:min-w-48 text-current flex flex-col gap-2  py-1 px-2 rounded-lg'>
            <form.Field
              name="street1"
              validators={{
                onChange: z.string().min(5).max(200)
              }}
              children={(field) => {
                return (
                  <label htmlFor="street" className="flex gap-3 items-center p-2 " >
                    <BiStreetView className="text-2xl  md:text-3xl shrink-0" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex justify-between items-baseline">
                        <small>
                          street address:
                        </small>
                      </div>
                      <input
                        type="text"
                        placeholder='street adresse, P,O. box, company name, c/o'
                        id={"street"}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className='bg-transparent w-full text-start '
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
              name="unit"
              validators={{
                onChange: z.string().min(5).max(200)
              }}
              children={(field) => {
                return (
                  <label htmlFor="unit" className="flex gap-3 items-center p-2" >
                    <BiBuilding className="text-2xl md:text-3xl shrink-0 " />
                    <div className={"flex flex-col grow relative"}>
                      <small>
                        unit:
                      </small>
                      <input
                        type={'text'}
                        placeholder='apartment, suite, unit, building, floor, hotel, etc'
                        id={"unit"}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className='bg-transparent w-full text-start '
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
            <div className="flex items-center justify-between py-2">
              <Checkbox active={active} onChange={() => { setActive(e => !e) }} >
                <span>
                  set as active address
                </span>
              </Checkbox>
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
                        update
                      </strong>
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
      </Dialog>

    </>
  )

}

export function DeleteAddress({ id }: { id: string }) {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  const [show, setShow] = useState(false)
  const mutation = useMutation({
    mutationFn: UserDeleteAdressesMutationFn,
    onSuccess(data, variables, context) {
      dispatch!(old => newUserData(old).deleteAdresse(data.id))
      setShow(false)
    },
  })
  return (
    <>
      <button className={"underline "} onClick={() => {
        // userLocation((coords) => {
        //   localStorage.setItem("coords", JSON.stringify(coords))
        // })
        if (user.status === "loggedIn")
          setShow(true)
      }}>
        <em className={"text-accent"}>
          <small>delete</small>
        </em>
      </button>
      <Dialog show={show} setShow={setShow}>
        <div className={"flex flex-col gap-2"}>
          <div
            className={"flex flex-col items-stretch gap-4"}
          >
            <span>delete address</span>
            {user.info?.addresses.list.map(e => {
              return e.id === id && (
                <div key={`user.info.addresses.${e.id}`} className='[&_input]:min-w-48 text-current flex flex-col gap-2  py-1 px-2 rounded-lg'>
                  <label htmlFor="street" className="flex gap-3 items-center p-2 " >
                    <BiStreetView className="text-2xl  md:text-3xl shrink-0" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex justify-between items-baseline">
                        <small>
                          street address:
                        </small>
                      </div>
                      <p className={"max-w-96"}>
                        {e.street1}
                      </p>
                    </div>

                  </label>
                  <label htmlFor="unit" className="flex gap-3 items-center p-2" >
                    <BiBuilding className="text-2xl md:text-3xl shrink-0 " />
                    <div className={"flex flex-col grow relative"}>
                      <small>
                        unit:
                      </small>
                      <p className={"max-w-96"}>
                        {e.unit}
                      </p>
                    </div>

                  </label>
                  <div className="flex items-center justify-between py-2">
                    {user.info?.addresses.active_address === id ? (
                      <strong className={"text-accent"}>
                        active address
                      </strong>
                    ) : ""}
                  </div>
                </div>
              )
            })}
          </div >
          <button
            disabled={mutation.isPending}
            onClick={() => {
              mutation.mutate({ id, token: user.info!.token })
            }}
            className={"self-center mt-6 px-10 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
            type="submit" >
            <strong className='rounded p-0.5 underline'>
              {mutation.isPending ? (
                <>
                  <LoaderDiv loader={"dots"} />
                </>
              ) :
                <>
                  delete adresse
                </>}
            </strong>

          </button>
        </div>


      </Dialog >

    </>
  )

}

export function AddUserAdresses() {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  const [show, setShow] = useState(false)
  const [active, setActive] = useState(true)

  const mutation = useMutation({
    mutationFn: UserAddAddressMutationFn,
    onSuccess(data, variables) {
      dispatch!(old => newUserData(old).addAdresse({ ...variables.coords, id: data.id }, active ? data.id : undefined))
      setShow(false)
    },
  })
  const form = useForm({
    defaultValues: {
      street: "",
      unit: "",
    },
    onSubmit: async ({ value }) => {
      await mutation.mutateAsync({
        isActive: active,
        coords: {
          city: "Marrakech",
          state: "Marrakech",
          street1: value.street,
          unit: value.unit
        },
        token: user.info!.token
      })
    },
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })
  return (
    <>
      <button className={"underline grow text-end"} onClick={() => {
        // userLocation((coords) => {
        //   localStorage.setItem("coords", JSON.stringify(coords))
        // })
        if (user.status === "loggedIn")
          setShow(true)
      }}>
        <em className={"text-accent"}>
          <small>
            add+
          </small>
        </em>
      </button>
      <Dialog show={show} setShow={setShow}>
        <form
          className={"flex flex-col gap-4"}
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
        >
          <span>add new address</span>
          <div className='[&_input]:min-w-48 text-current flex flex-col gap-2  py-1 px-2 rounded-lg'>
            <form.Field
              name="street"
              validators={{
                onChange: z.string().min(5).max(200)
              }}
              children={(field) => {
                return (
                  <label htmlFor="street" className="flex gap-3 items-center p-2 " >
                    <BiStreetView className="text-2xl  md:text-3xl shrink-0" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex justify-between items-baseline">
                        <small>
                          street address:
                        </small>
                      </div>
                      <input
                        type="text"
                        placeholder='street adresse, P,O. box, company name, c/o'
                        id={"street"}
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
              name="unit"
              validators={{
                onChange: z.string().min(5).max(200)
              }}
              children={(field) => {
                return (
                  <label htmlFor="unit" className="flex gap-3 items-center p-2" >
                    <BiBuilding className="text-2xl md:text-3xl shrink-0 " />
                    <div className={"flex flex-col grow relative"}>
                      <small>
                        unit:
                      </small>
                      <input
                        type={'text'}
                        placeholder='apartment, suite, unit, building, floor, hotel, etc'
                        id={"unit"}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        className='bg-transparent w-full text-start '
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
            <div className="flex items-center justify-between py-2">
              <Checkbox active={active} onChange={() => { setActive(e => !e) }} >
                <span>
                  set as active address
                </span>
              </Checkbox>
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
                        add adresse
                      </strong>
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
      </Dialog>

    </>
  )
}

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

export function ReplaceAdresse() {
  const [show, setShow] = useState(false)
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  const mutation = useMutation({
    mutationFn: UserUpdateAdressesMutationFn,
    onSuccess(data, variables, context) {
      dispatch!(old => newUserData(old).updateAdresse({ active_address: variables.active_Address_id ?? undefined }))
      setShow(false)
    },
  })
  return (
    <>
      <button className={"underline "} onClick={() => {
        // userLocation((coords) => {
        //   localStorage.setItem("coords", JSON.stringify(coords))
        // })
        if (user.status === "loggedIn")
          setShow(true)
      }}>
        <em className={"text-accent"}>
          <small>replace</small>
        </em>
      </button>
      <Dialog show={show} setShow={setShow}>
        <div className={"flex flex-col gap-2"}>
          <div
            className={"flex flex-col items-stretch gap-4"}
          >
            <span>delete address</span>
            {user.info?.addresses.list.map(e => {
              return (
                <button onClick={() => {
                  mutation.mutate({ active_Address_id: e.id, token: user.info!.token })
                }}
                  key={`user.info.addresses.${e.id}`}
                  className='[&_input]:min-w-48 text-current flex flex-col gap-2  py-1 px-2 rounded-lg'>
                  <label htmlFor="street" className="flex gap-3 items-center p-2 " >
                    <BiStreetView className="text-2xl  md:text-3xl shrink-0" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex justify-between items-baseline">
                        <small>
                          street address:
                        </small>
                      </div>
                      <p className={"max-w-96"}>
                        {e.street1}
                      </p>
                    </div>

                  </label>
                  <label htmlFor="unit" className="flex gap-3 items-center p-2" >
                    <BiBuilding className="text-2xl md:text-3xl shrink-0 " />
                    <div className={"flex flex-col grow relative"}>
                      <small>
                        unit:
                      </small>
                      <p className={"max-w-96"}>
                        {e.unit}
                      </p>
                    </div>

                  </label>
                  <div className="flex items-center justify-between py-2">
                    {mutation.isPending ? <LoaderDiv loader={"dots"} /> : user.info?.addresses.active_address === e.id ? (
                      <strong className={"text-accent"}>
                        active address
                      </strong>
                    ) : ""}
                  </div>
                </button>
              )
            })}
          </div >
          {/* <button
            disabled={mutation.isPending}
            onClick={() => {
              // mutation.mutate({ id, token: user.info!.token })
            }}
            className={"self-center mt-6 px-10 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
            type="submit" >
            <strong className='rounded p-0.5 underline'>
              {mutation.isPending ? (
                <>
                  <LoaderDiv loader={"dots"} />
                </>
              ) :
                <>
                  delete adresse
                </>}
            </strong>

          </button> */}
        </div>


      </Dialog >

    </>
  )
}
