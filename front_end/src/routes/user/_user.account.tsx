import Dialog from '@/components/Dialog'
import { Section } from '@/components/Section'
import { updateUser } from '@/lib/user'
import { UserDataUpdateMutationFn } from '@/lib/userQueries/userMutateOptions'
import { formatBytes } from '@/utils/utils'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createFileRoute, useRouteContext, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { CiPickerEmpty } from 'react-icons/ci'
import { MdAccountCircle, MdArrowBackIos } from 'react-icons/md'
import { USER } from '../../../../types'
import { useForm } from '@tanstack/react-form'
import { clientUpdateUserMutationSchema, UpdateUserMutationSchema } from '../../../../schema/user'
import { zodValidator } from '@tanstack/zod-form-adapter'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'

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
            <div className="flex flex-col gap-3 px-2 [&_em]:text-accent-light [&_em]:text-base [&_.null]:text-gray-600">
              {/* // * user info */}
              <div className="flex justify-between items-center px-2">
                <small className="text-slate-500">
                  <Trans ns="user" i18nKey="userInfo.userInfo">user info</Trans>
                </small>
                <button>
                </button>
              </div>
              <div className="pb-2 px-4">
                <div className="flex items-center gap-2 p-0.5">
                  <small>
                    <Trans ns="user" i18nKey="name">name </Trans>
                  </small>
                  <span>:</span>
                  <AddUserInfo fields={"nickname"} />
                </div>
                <div className="flex items-center gap-2 p-0.5">
                  <small>
                    <Trans ns="user" i18nKey="email">Email </Trans>
                  </small>
                  <span>:</span>
                  <em>{`"${user.info?.email}"`}</em>
                </div>
                <div className="flex items-center gap-2 p-0.5">
                  <small>
                    <Trans ns="user" i18nKey="password">password </Trans>
                  </small>
                  <span>:</span>
                  <em>&quot;####&quot;</em>
                </div>
                <div className="flex items-center gap-2 p-0.5">
                  <small>
                    <Trans ns="user" i18nKey="phoneNum">phone number </Trans>
                  </small>
                  <span>:</span>
                  <AddUserInfo fields={"phoneNum"} />
                </div>
                {/*   //todo adresses */}

                {/* <div className="flex items-center gap-2 p-0.5">
                  <small>
                    <Trans i18nKey="ageRating" ns="esrb">age rating </Trans>
                  </small>
                  <span>:</span>
                  <span>{esrbLimits}</span>
                </div> */}
              </div>



            </div>
            <div className="flex px-3 flex-col gap-6 items-start">

              {/* // * data saver */}
              <div className="relative self-stretch">
                {/* <Checkbox
                  state={dataSaver}
                  setState={setDataSaver}
                  styles="[&+.absolute]:hover:opacity-100"
                >
                  <small>
                    <Trans i18nKey="user:dataSaver">data saver</Trans>
                  </small>
                </Checkbox> */}
                {/* <div className="opacity-0 absolute bottom-[125%] left-0  rounded-lg p-2 bg-slate-700 text-white overflow-scroll select-none pointer-events-none">
                  <small><Trans i18nKey="user:checkTheBox">check to save network data (low resolution images !)</Trans></small>
                </div> */}
              </div>

              {/* <div className="flex gap-3 flex-col opacity-70">
                <button className="flex gap-2 items-center underline underline-offset-2" onClick={() => { setMakeReport((e) => !e) }}>
                  <VscIssueDraft />
                  <small><Trans ns="user" i18nKey="ReportIssue.MakeReport">report an issue</Trans></small>
                </button>
                <Link to={`/${PATHS.gameRequests}`} state={{ from: pathname }} className="flex gap-2 items-center underline underline-offset-2" onClick={() => { setMakeReport((e) => !e) }}>
                  <GoRequestChanges />
                  <small><Trans i18nKey="requestGame">request a game</Trans></small>
                </Link>
              </div> */}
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