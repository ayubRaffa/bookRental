import { useRouteContext } from "@tanstack/react-router"
import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { UserAddAddressMutationFn, UserDeleteAdressesMutationFn, UserUpdateAdressesMutationFn } from "@/lib/userQueries/userMutateOptions"
import { newUserData } from "@/lib/user"
import { useForm } from "@tanstack/react-form"
import { zodValidator } from "@tanstack/zod-form-adapter"
import Dialog from "./dialogs/Dialog"
import { BiBuilding, BiCheck, BiStreetView } from "react-icons/bi"
import { z } from "zod"
import { FaTimes } from "react-icons/fa"
import Checkbox from "./CheckBox"
import LoaderDiv from "./loadersMaterials/LoaderDiv"
import { t } from "i18next"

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
            {
              t("update")
            }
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
          <span>{
            t("user:address.ua")
          }</span>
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
                      <div className="flex gap-2 items-baseline">
                        <small>
                          {
                            t("user:address.sa")
                          }
                        </small>
                        <small>:</small>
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
                      <div className={"flex gap-2"}>
                        <small>
                          {
                            t("user:address.unit")
                          }
                        </small>
                        <small>:</small>
                      </div>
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
                  {
                    t("user:address.saa")
                  }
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
                    className={"self-center mt-6 primaryBtn"}
                    type="submit" disabled={!canSubmit}>
                    {isSubmitting ? (
                      <LoaderDiv loader={"dots"} />
                    ) : (
                      <strong className='rounded p-0.5 underline'>
                        {
                          t("update")
                        }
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
          <small>{
            t("delete")
          }</small>
        </em>
      </button>
      <Dialog show={show} setShow={setShow}>
        <div className={"flex flex-col gap-2"}>
          <div
            className={"flex flex-col items-stretch gap-4"}
          >
            <span>{
              t("user:address.d")
            }</span>
            {user.info?.addresses.list.map(e => {
              return e.id === id && (
                <div key={`user.info.addresses.${e.id}`} className='[&_input]:min-w-48 text-current flex flex-col gap-2  py-1 px-2 rounded-lg'>
                  <label htmlFor="street" className="flex gap-3 items-center p-2 " >
                    <BiStreetView className="text-2xl  md:text-3xl shrink-0" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex justify-between items-baseline">
                        <small>
                          {
                            t("user:address.sa")
                          }
                        </small>
                        <small>:</small>
                      </div>
                      <p className={"max-w-96"}>
                        {e.street1}
                      </p>
                    </div>

                  </label>
                  <label htmlFor="unit" className="flex gap-3 items-center p-2" >
                    <BiBuilding className="text-2xl md:text-3xl shrink-0 " />
                    <div className={"flex flex-col grow relative"}>
                      <div className={"flex gap-2"}>
                        <small>
                          {
                            t("user:address.unit")
                          }
                        </small>
                        <small>:</small>
                      </div>
                      <p className={"max-w-96"}>
                        {e.unit}
                      </p>
                    </div>

                  </label>
                  <div className="flex items-center justify-between py-2">
                    {user.info?.addresses.active_address === id ? (
                      <strong className={"text-accent"}>
                        {
                          t("user:address.aa")
                        }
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
              mutation.mutate({ id })
            }}
            className={"self-center mt-6 px-10 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
            type="submit" >
            <strong className='rounded p-0.5 underline'>
              {mutation.isPending ? (
                <LoaderDiv loader={"dots"} />
              ) :
                t("user:address.d")
              }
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
            {
              t("add+")
            }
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
          <span>{
            t("user:address.ana")
          }</span>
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
                      <div className="flex gap-2 items-baseline">
                        <small>
                          {
                            t("user:address.sa")
                          }
                        </small>
                        <small>:</small>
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
                      <div className={"flex gap-2"}>
                        <small>
                          {
                            t("user:address.unit")
                          }
                        </small>
                        <small>:</small>
                      </div>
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
                  {
                    t("user:address.saa")
                  }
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
                    className={"self-center mt-6 primaryBtn"}
                    type="submit" disabled={!canSubmit}>
                    {isSubmitting ? (
                      <LoaderDiv loader={"dots"} />
                    ) : (
                      <strong className='rounded p-0.5 underline'>
                        {
                          t("user:address.add")
                        }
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
          <small>{
            t("user:address.replace")
          }</small>
        </em>
      </button>
      <Dialog show={show} setShow={setShow}>
        <div className={"flex flex-col gap-2"}>
          <div
            className={"flex flex-col items-stretch gap-4"}
          >
            <span>{
              t("user:address.d")
            }</span>
            {user.info?.addresses.list.map(e => {
              return (
                <button onClick={() => {
                  mutation.mutate({ active_Address_id: e.id })
                }}
                  key={`user.info.addresses.${e.id}`}
                  className='[&_input]:min-w-48 text-current flex flex-col gap-2  py-1 px-2 rounded-lg'>
                  <label htmlFor="street" className="flex gap-3 items-center p-2 " >
                    <BiStreetView className="text-2xl  md:text-3xl shrink-0" />
                    <div className={"flex flex-col grow"}>
                      <div className="flex gap-2 items-baseline">
                        <small>
                          {
                            t("user:address.sa")
                          }
                        </small>
                        <small>:</small>
                      </div>
                      <p className={"max-w-96"}>
                        {e.street1}
                      </p>
                    </div>

                  </label>
                  <label htmlFor="unit" className="flex gap-3 items-center p-2" >
                    <BiBuilding className="text-2xl md:text-3xl shrink-0 " />
                    <div className={"flex flex-col grow relative"}>
                      <div className={"flex gap-2"}>
                        <small>
                          {
                            t("user:address.unit")
                          }
                        </small>
                        <small>:</small>
                      </div>
                      <p className={"max-w-96"}>
                        {e.unit}
                      </p>
                    </div>

                  </label>
                  <div className="flex items-center justify-between py-2">
                    {mutation.isPending ? <LoaderDiv loader={"dots"} /> : user.info?.addresses.active_address === e.id ? (
                      <strong className={"text-accent"}>
                        {
                          t("user:address.aa")
                        }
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
