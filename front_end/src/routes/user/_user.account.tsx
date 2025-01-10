import { Section } from '@/components/Section'
import { formatBytes } from '@/utils/utils'
import { useQueryClient } from '@tanstack/react-query'
import { createFileRoute, Link, useRouteContext, useRouter } from '@tanstack/react-router'
import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { CiPickerEmpty } from 'react-icons/ci'
import { MdAccountCircle, MdArrowBackIos } from 'react-icons/md'
import { LogOut } from '@/components/LogOut'
import { AddUserAdresses, AddUserInfo, DeleteAddress, UpdateAddress } from '@/components/userAddress'
import { plans } from '../../../../utils/constants'
import { IoIosRadioButtonOff, IoIosRadioButtonOn } from 'react-icons/io'
import { BiEdit } from 'react-icons/bi'
import { formatDistanceToNow } from 'date-fns'
import { RiContractLine } from 'react-icons/ri'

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
  console.log("🚀 ~ C ~ user:", user)

  const { size: localStorageSize } = new Blob(Object.values(sessionStorage))
  const queryClient = useQueryClient()
  const router = useRouter()

  const [signOutConfirm, setSignOutConfirm] = useState(false)


  return (
    <Section noWrap title={"user account"} icon={
      <MdAccountCircle />
    }>
      <div className="">

        <div className="relative h-fit flex flex-col gap-8 px-2">
          <div className={"flex justify-items-center justify-between"}>
            <span>{user?.info?.nickname || user.info?.email.replace(/@.+/, '')}</span>
            logo
          </div>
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
              <div className="pb-2 px-4 flex flex-col items-stretch gap-2">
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
                <div className="px-0.5 py-1">
                  <div className={"flex items-center gap-2 "}>
                    <small>
                      <Trans ns="user" i18nKey="phoneNum">phone number </Trans>
                    </small>
                    <span>:</span>
                    <AddUserInfo fields={"phoneNum"} />
                  </div>
                  {/* <small className={"text-xs mx-6"}>may be used to assist delivery</small> */}
                </div>
                <div className="flex items-center gap-2 px-0.5">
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
                      <div key={`addresses.list.map.${e.id}`} className={`${user.info?.addresses.active_address === e.id
                        ? " "
                        : ""
                        } bg-primary-light flex flex-col justify-between  gap-2  p-1 rounded-md relative`}>

                        <div className={"p-2"}>
                          <div className="flex items-start flex-wrap  items- center gap-2 p-0.5">
                            <small>
                              street
                            </small>
                            <span>:</span>
                            <em className={"max-w-96"}>
                              {e.street1}
                            </em>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 p-0.5">
                            <small>
                              unit
                            </small>
                            <span>:</span>
                            <em className={"max-w-96"}>
                              {e.unit}
                            </em>
                          </div>
                        </div>
                        <div className={"self-end flex gap-4 items-center"}>
                          {user.info?.addresses.active_address === e.id && (
                            <strong className={"text-accent "}>
                              default
                            </strong>
                          )}
                          <UpdateAddress id={e.id} street1={e.street1} unit={e.unit} />
                          <DeleteAddress id={e.id} />
                        </div>
                      </div>
                    </>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2 px-0.5 pt-6 pb-1">
                  <small>
                    subscription
                  </small>
                  <span>:</span>
                  {user.info?.subscription ? (
                    <Link to={"/user/revisePlan"}>
                      <em className={"underline"}>
                        edit
                        <BiEdit className={"inline mx-1"} />
                      </em>
                    </Link>
                  ) : (
                    <Link to={"/user/plans"}>
                      <em className={"underline"}>
                        choose plan
                        <RiContractLine className={"inline mx-1"} />
                      </em>
                    </Link>
                  )}

                </div>
                {user.info?.subscription && plans.map((e) => {
                  if (user.info?.subscription?.payPal_plan_id === e.payPal_plan_id)
                    return (
                      <div className={"px-4"}>
                        <div key={`$plans.${e.payPal_plan_id}`}
                          className={`w-full flex  gap-4 items-center dark bg-background text-foreground shadow-md rounded-lg p-2
                           ${user.info.subscription.status === "ACTIVE" ? "[&_strong]:text-accent" : "[&_strong]:text-gray-500"}`} >
                          {user.info.subscription.status === "ACTIVE" ? (
                            <IoIosRadioButtonOn className={'fill-accent self-start my-2'} />
                          ) : (
                            <IoIosRadioButtonOff className={"self-start my-2"} />
                          )}
                          <div className={"flex basis-full justify-between flex-col gap-2 md:flex-row md:items-center"}>
                            <div className={'flex  gap-4 items-center '}>
                              <div className={'flex gap-2 items-center'}>
                                <strong
                                  className={' text-lg'}
                                >
                                  {e.label}
                                </strong>
                                {/* <small>({e.name})</small> */}
                              </div>
                              <small>
                                {e.period}
                              </small>
                            </div>
                            <div className={"self-e nd"}>
                              <strong
                                className={`items-center flex-nowrap text-xl  inline-flex gap-1 `}
                              >
                                {e.monthFee}
                                <>.د.م </>
                              </strong>
                              <small>/ month</small>
                            </div>
                          </div>
                        </div>
                        <div className={"flex flex-wrap items-center gap-2 px-5 pt-4 pb-1"}>
                          <small>
                            next billing cycle
                          </small>
                          <span>:</span>
                          {user.info.subscription.next_billing_time
                            ? <>
                              <em>
                                {formatDistanceToNow(user.info.subscription.next_billing_time, { addSuffix: true })}
                              </em>
                            </>
                            : ""}
                        </div>
                      </div>

                    )
                })}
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
