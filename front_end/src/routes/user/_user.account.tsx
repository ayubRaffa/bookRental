import Dialog from '@/components/Dialog'
import { Section } from '@/components/Section'
import { updateUser } from '@/lib/user'
import { UserAddAddressMutationFn, UserDataUpdateMutationFn, UserDeleteAdressesMutationFn, UserUpdateAdressesMutationFn } from '@/lib/userQueries/userMutateOptions'
import { formatBytes } from '@/utils/utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createFileRoute, useRouteContext, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { CiPickerEmpty } from 'react-icons/ci'
import { MdAccountCircle, MdArrowBackIos } from 'react-icons/md'
import { USER } from '../../../../types'
import { useForm } from '@tanstack/react-form'
import { clientUpdateUserMutationSchema } from '../../../../schema/user'
import { zodValidator } from '@tanstack/zod-form-adapter'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { BiBuilding, BiCheck, BiStreetView } from 'react-icons/bi'
import { FaTimes } from 'react-icons/fa'
import Checkbox from '@/components/CheckBox'
import { z } from 'zod'

export const Route = createFileRoute('/user/_user/account')({
  component: C,
})


function C() {
  const { t } = useTranslation()
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })

  const { size: localStorageSize } = new Blob(Object.values(sessionStorage))
  const queryClient = useQueryClient()
  const router = useRouter()

  const [signOutConfirm, setSignOutConfirm] = useState(false)


  return (
    <Section title={"user account"} icon={
      <MdAccountCircle />
    }>
      <div className="">

        <div className="relative h-fit flex flex-col gap-6 px-2">
          <span>{user?.info?.nickname || user.info?.email.replace(/@.+/, '')}</span>
          <div className={`flex flex-col gap-6 overflow-hidden`}>
            <div className="flex flex-col gap-3 px-2 [&_em]:text-accent  [&_em]:text-base [&_.null]:text-gray-600">
              {/* // * user info */}
              <div className="flex justify-between items-center px-2">
                <small className="text-slate-500">
                  <Trans ns="user" i18nKey="userInfo.userInfo">user info</Trans>
                </small>
                <button>
                </button>
              </div>
              <div className="pb-2 px-4">
                <div className="flex items-center gap-2 px-0.5 py-1">
                  <small>
                    <Trans ns="user" i18nKey="name">name </Trans>
                  </small>
                  <span>:</span>
                  <AddUserInfo fields={"nickname"} />
                </div>
                <div className="flex items-center gap-2 px-0.5 py-1">
                  <small>
                    <Trans ns="user" i18nKey="email">Email </Trans>
                  </small>
                  <span>:</span>
                  <em>{`"${user.info?.email}"`}</em>
                </div>
                <div className="flex items-center gap-2 px-0.5 py-1">
                  <small>
                    <Trans ns="user" i18nKey="password">password </Trans>
                  </small>
                  <span>:</span>
                  <em>&quot;####&quot;</em>
                </div>
                <div className="flex items-center gap-2 px-0.5 py-1">
                  <small>
                    <Trans ns="user" i18nKey="phoneNum">phone number </Trans>
                  </small>
                  <span>:</span>
                  <AddUserInfo fields={"phoneNum"} />
                </div>
                <div className="flex items-center gap-2 px-0.5 py-1">
                  <small>
                    <Trans ns="user" i18nKey="adresses">adresses </Trans>
                  </small>
                  <span>:</span>
                  <AddUserAdresses />
                </div>
                {/*   //todo adresses */}
                <div className="px-5  flex flex-col justify-between items-stretch gap-2">
                  {user.info?.addresses.list.map((e, i) => (
                    <>
                      <div className={`${user.info?.addresses.active_address === e.id
                        ? "shadow-md  bg-primary"
                        : "bg-primary-foreground"
                        } flex flex-col justify-between  gap-2  p-1 rounded relative`}>
                        <div className={"self-end flex gap-4 items-center"}>
                          {user.info?.addresses.active_address === e.id && (
                            <strong className={"text-accent "}>
                              active
                            </strong>
                          )}
                          <UpdateAddress id={e.id} street1={e.street1} unit={e.unit} />
                          <DeleteAddress id={e.id} />
                        </div>
                        <div className={"p-2"}>
                          <div key={`addresses.list.${e.street1}.${i}`} className="flex items-start flex-wrap  items- center gap-2 p-0.5">
                            <small>
                              street
                            </small>
                            <span>:</span>
                            <em className={"max-w-96"}>
                              {e.street1}
                            </em>
                          </div>
                          <div key={`addresses.list.${e.unit}.${i}`} className="flex flex-wrap items-center gap-2 p-0.5">
                            <small>
                              unit
                            </small>
                            <span>:</span>
                            <em className={"max-w-96"}>
                              {e.unit}
                            </em>
                          </div>
                        </div>

                      </div>
                    </>
                  ))}
                </div>
              </div>



            </div>
          </div>
          <div className="flex justify-between items-center gap-4">
            {/* // *  memory usage  */}
            {localStorageSize ? (
              <div className="flex flex-col [&_.clairCache]:focus-within:block [&.MdArrowBackIos]:focus-within:-rotate-90">
                <button className="flex items-center gap-3">
                  <small>
                    cache sizes
                  </small>
                  <small>:</small>
                  <small className="Chip">{formatBytes({ Bytes: localStorageSize, t, decimals: 2 })[0]}</small>
                  <small className="Chip">{formatBytes({ Bytes: localStorageSize, t, decimals: 2 })[1]}</small>
                  <small><MdArrowBackIos className="inline " /></small>
                </button>
                <button
                  className="clairCache hidden underline underline-offset-2"
                  onClick={() => {
                    queryClient.removeQueries()
                    setTimeout(() => {
                      router.invalidate()
                    }, 500);
                  }}
                >
                  clear cache

                  {/* <MdClearAll className="inline" /> */}
                  <CiPickerEmpty className="inline" />
                </button>
              </div>
            ) : ''}
            {/* // * share website */}
            {/* <small>share website</small> */}
            {/* //* log out */}
            {user && (
              <button
                type="button"
                className="underline underline-offset-2 text-end self-end"
                onClick={() => { setSignOutConfirm(true) }}
              >
                <small>
                  log out
                </small>
              </button>
            )}
            <LogOut
              setSignOutConfirm={setSignOutConfirm}
              signOutConfirm={signOutConfirm}
            />
          </div>
        </div>
      </div>
    </Section>
  )

}


function AddUserInfo({ fields }: { fields: (keyof USER["clientUpdate"]) }) {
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
      dispatch!(old => updateUser(old).info(fields, data.newData[fields]))
      setShow(false)

    },

  })
  const form = useForm({
    defaultValues: {
      // phoneNum: user.info?.phoneNum || "",
      // profile_picture_url: user.info?.profile_picture_url || "",
      // nickname: user.info?.nickname || "",
      // userLang: "",
      [fields]: user.info![fields] || ""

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
      {user.info![fields] ? (
        <div className={"flex gap-14 justify-between"}>
          <em>&quot;
            {user.info![fields]}
            &quot;</em>
          <button className={"underline "} onClick={() => {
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
              <>
                <button
                  className={""}
                  type="submit" disabled={!canSubmit}>
                  {isSubmitting ? (
                    <LoaderDiv loader={"dots"} accent className={"size-3"} />
                  ) : (
                    <span className='text-sm  rounded p-0.5 underline'>
                      send
                    </span>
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
    </>
  )
}




function LogOut({ signOutConfirm, setSignOutConfirm }: { signOutConfirm: boolean, setSignOutConfirm: React.Dispatch<React.SetStateAction<boolean>> }) {
  const dispatch = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[1]!
    },
  })

  return (
    <Dialog show={signOutConfirm} setShow={setSignOutConfirm}>

      <div className={" flex flex-col gap-3 "}>
        <p>
          are you sure you wanna sign out ?
        </p>
        <div className="flex justify-center gap-6">
          <button
            className="hover:bg-slate-500 border rounded-lg border-black px-6 py-1"
            onClick={() => {
              dispatch(old => updateUser(old).logout())

            }}
          >
            <p>yes</p>
          </button>

          <button
            className="hover:bg-slate-500 border rounded-lg border-black px-6 py-1"
            onClick={() => { setSignOutConfirm(false) }}
          >
            <p>no</p>
          </button>
        </div>
      </div>
    </Dialog>

  )
}

function AddUserAdresses() {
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
      dispatch!(old => updateUser(old).addAdresse({ ...variables.coords, id: data.id }, active ? data.id : undefined))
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
      <button className={"underline "} onClick={() => {
        // userLocation((coords) => {
        //   localStorage.setItem("coords", JSON.stringify(coords))
        // })
        setShow(true)
      }}>
        <em className={"text-accent"}>
          add+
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
                  set active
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

function UpdateAddress({ street1, unit, id }: { street1: string, unit: string, id: string }) {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  const [show, setShow] = useState(false)
  const mutation = useMutation({
    mutationFn: UserUpdateAdressesMutationFn,
    onSuccess(data, variables, context) {
      dispatch!(old => updateUser(old).updateAdresse({ ...variables.coords, id }, active ? variables.active_Address_id : undefined))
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
        setShow(true)
      }}>
        <em className={"text-accent"}>
          update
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
                  set active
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

function DeleteAddress({ id }: { id: string }) {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  const [show, setShow] = useState(false)
  const mutation = useMutation({
    mutationFn: UserDeleteAdressesMutationFn,
    onSuccess(data, variables, context) {
      dispatch!(old => updateUser(old).deleteAdresse(data.id))
      setShow(false)
    },
  })
  return (
    <>
      <button className={"underline "} onClick={() => {
        // userLocation((coords) => {
        //   localStorage.setItem("coords", JSON.stringify(coords))
        // })
        setShow(true)
      }}>
        <em className={"text-accent"}>
          delete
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
                <div className='[&_input]:min-w-48 text-current flex flex-col gap-2  py-1 px-2 rounded-lg'>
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