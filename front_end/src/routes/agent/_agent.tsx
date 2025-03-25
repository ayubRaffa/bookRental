import { RentsQuery } from '@/lib/agent/queries'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { RENTALS, USER } from '../../../../@types/types'
import { Section } from '@/components/Section'
import { MdPendingActions } from 'react-icons/md'
import { baseUrls, LANGUAGES } from '../../../../utils/constants'
import { formatDistanceToNow } from 'date-fns'
import { useTranslation } from 'react-i18next'
import { TbTruckDelivery, TbTruckReturn } from 'react-icons/tb'
import { RentStatusUpdate } from '@/lib/agent/mutation'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { ErrorC } from '@/components/errs/ErrorC'

const roles = ["user", "agent", "admin"] as const


export const Route = createFileRoute('/agent/_agent')({
  beforeLoad({ context: { userState } }) {
    const role = userState[0].info?.role || "user"
    if (roles.indexOf(role) < 1)
      throw redirect({ to: "/" })
  },
  loader({ context: { queryClient } }) {
    return queryClient.ensureQueryData(RentsQuery)
  },
  component: C,
})


function C() {
  const { i18n: { language } } = useTranslation("rentals")

  const { data: rents } = useSuspenseQuery(RentsQuery)

  const [, reRender] = useState(false)

  const { mutate, isError, error, isPending, reset } = useMutation({
    mutationFn: RentStatusUpdate,
    onSettled(data, error, variables, context) {
      console.log("🚀 ~ onSettled ~ data, error, variables, context:", data, error, variables, context)
    },
    onSuccess(data, variables, context) {
      reRender(e => !e)
    },
  })

  const history = useMemo(() => {
    const h: Partial<
      Record<
        typeof rents[number]["status"],
        typeof rents
      >
    > = {}
    rents?.forEach((e) => {
      if (h[e.status]) h[e.status]?.unshift(e)
      else h[e.status] = [e]
    })
    return h
  }, [rents])

  return (
    <div>

      {history.returning && (
        <Section icon={<TbTruckReturn />} title={'return requests'}>
          {history.returning?.map((e) => (
            <div
              key={`user.info?.rental_history.${e._id}`}
              className={'flex gap-3'}
            >
              <div>
                <img
                  className="rounded-l rounded-r-lg w-32  "
                  src={`${baseUrls.imageUrl}${e.bookInfo?.imageUrl}`}
                  alt={e.bookInfo?.title}
                  loading="lazy"
                  sizes="(max-width:680px) 40vw, 23vw"
                />
                <span>{e.bookInfo?.title}</span>
              </div>
              <div className={'flex gap-2 flex-col py-4'}>
                <div className={'flex  gap-2'}>
                  <small>status</small>
                  <small>:</small>
                  <em>returning ...</em>
                </div>
                <div className={'flex gap-2'}>
                  <small>requested in</small>
                  <small>:</small>
                  <span>
                    {e.requested_on &&
                      formatDistanceToNow(e.requested_on, {
                        addSuffix: true,
                        locale: LANGUAGES.find((e) => (e.code === language))?.locale,
                      })}
                  </span>
                </div>
                <div className={'flex gap-2'}>
                  <small>delivered in</small>
                  <small>:</small>
                  <span>
                    {e.dropping_Date_requested &&
                      formatDistanceToNow(e.dropping_Date_requested, {
                        addSuffix: true,
                        locale: LANGUAGES.find((e) => (e.code === language))?.locale,
                      })}
                  </span>
                </div>
                {e.swapWith_id ? (
                  <>
                    <em>
                      waiting for the exchange with the book:{' '}
                      {
                        rents?.find((e) => e._id === e.swapWith_id)
                          ?.bookInfo?.title
                      }
                    </em>
                  </>
                ) : (
                  <div className={'py-6'}>

                  </div>
                )}
                {/* //todo {e.copy_id} */}
                {error ? <ErrorC error={error} reset={reset} />
                  : <button
                    disabled={isPending}
                    className="primaryBtn"
                    onClick={() => {
                      mutate({ rent_id: e._id, operation: "returned" })
                    }}
                  >
                    {isPending
                      ? <LoaderDiv loader={"dots"} />
                      : <span>returned</span>
                    }
                  </button>
                }
                {error ? <ErrorC error={error} reset={reset} /> : <button
                  disabled={isPending}
                  className="secondaryBtn"
                  onClick={() => {
                    mutate({ rent_id: e._id, operation: "rejected" })
                  }}
                >
                  {isPending
                    ? <LoaderDiv loader={"dots"} />
                    : <span>cancel</span>
                  }
                </button>}
              </div>
            </div>
          ))}
        </Section>
      )}
      {history.pending && (
        <Section icon={<MdPendingActions />} title={'pending books'}>
          {history.pending?.map((e) => (
            <div
              key={`user.info?.rental_history.${e._id}`}
              className={'flex gap-3'}
            >
              <div>
                <img
                  className="rounded-l rounded-r-lg w-32  "
                  src={`${baseUrls.imageUrl}${e.bookInfo?.imageUrl}`}
                  alt={e.bookInfo?.title}
                  loading="lazy"
                  sizes="(max-width:680px) 40vw, 23vw"
                />
                <span>{e.bookInfo?.title}</span>
              </div>
              <div className={'flex gap-4 flex-col py-4'}>
                <div className={'flex items-center gap-2'}>
                  <small>status :</small>
                  <em>pending ...</em>
                </div>
                <div className={'flex gap-2'}>
                  <small>requested in</small>
                  <small>:</small>
                  <span>
                    {e.requested_on &&
                      formatDistanceToNow(e.requested_on!, {
                        locale: LANGUAGES.find((e) => (e.code === language))?.locale,
                        addSuffix: true /* locale */,
                      })}
                  </span>
                </div>
                <div className={'py-6'}>
                  {e.swapWith_id ? (
                    <em>
                      waiting for the exchange with book:
                      <strong>
                        {
                          rents?.find((p) => p._id === e.swapWith_id)
                            ?.bookInfo?.title
                        }
                      </strong>
                    </em>
                  ) : (
                    ''
                  )}
                  <b className={'pt-4'}>
                    "your request is currently being processed. Once your request it confirmed, your
                    book will be shipped and on its way o you!"
                  </b>
                  {/* //todo {e.copy_id} */}
                  {/* //todo reject */}
                  {/* <button
                      className={'underline text-start '}
                      onClick={() => {
                        setRentsDialogContainer(true)
                        setBook_id(e.bookInfo?.book_id)
                      }}
                    >
                      <small>reject request</small>
                    </button> */}
                </div>
                <UserInfo info={e.user} />
                {error ? <ErrorC error={error} reset={reset} />
                  : <button
                    disabled={isPending}
                    className="primaryBtn"
                    onClick={() => {
                      mutate({ rent_id: e._id, operation: "delivering" })
                    }}
                  >
                    {isPending
                      ? <LoaderDiv loader={"dots"} />
                      : <span>deliver book</span>
                    }
                  </button>
                }
              </div>

            </div>
          ))}
        </Section>
      )}
      {history.delivering && (
        <Section icon={<TbTruckDelivery />} title={'now delivering books'}>
          {history.delivering?.map((e) => (
            <div
              className={'flex gap-3'}
              key={`user.info?.rental_history.${e._id}`}
            >
              <div>
                <img
                  className="rounded-l rounded-r-lg w-32  "
                  src={`${baseUrls.imageUrl}${e.bookInfo?.imageUrl}`}
                  alt={e.bookInfo?.title}
                  loading="lazy"
                  sizes="(max-width:680px) 40vw, 23vw"
                />
                <span>{e.bookInfo?.title}</span>
              </div>
              <div className={'flex gap-2 flex-col py-4'}>
                <div className={'flex items-center gap-2'}>
                  <small>status :</small>
                  <em>delivering ...</em>
                </div>
                <div className={'flex gap-2'}>
                  <small>requested in</small>
                  <small>:</small>
                  <span>
                    {e.requested_on &&
                      formatDistanceToNow(e.requested_on!, {
                        locale: LANGUAGES.find((e) => (e.code === language))?.locale,
                        addSuffix: true /* locale */,
                      })}
                  </span>
                </div>
                <b className={'pt-4'}>
                  "your book is on its way! Our delivery agency will contact you
                  soon. Enjoy your reading!"
                </b>
                {e.swapWith_id ? (
                  <div>
                    <em>
                      requested to swap with :{' '}
                      {
                        rents?.find((p) => p._id === e.swapWith_id)
                          ?.bookInfo?.title
                      }
                    </em>
                    <em className={'px-4'}>
                      <small>exchange at delivery</small>
                    </em>
                  </div>
                ) : (
                  ''
                )}
                {/* //todo {e.copy_id} */}
                      //todo copy image
                <UserInfo info={e.user} />
                {error ? <ErrorC error={error} reset={reset} />
                  : <button
                    disabled={isPending}
                    className="primaryBtn"
                    onClick={() => {
                      mutate({ rent_id: e._id, operation: "delivered" })
                    }}
                  >
                    {isPending
                      ? <LoaderDiv loader={"dots"} />
                      : <span>delivered</span>
                    }
                  </button>
                }
                {/* {error ? <ErrorC error={error} reset={reset} />
                  : <button
                    disabled={isPending}
                    className="primaryBtn"
                    onClick={() => {
                      mutate({ rent_id: e._id, operation: "rejected" })
                    }}
                  >
                    {isPending
                      ? <LoaderDiv loader={"dots"} />
                      : <span>rejected</span>
                    }
                  </button>
                } */} //todo on delivering échec
              </div>
            </div>
          ))}
        </Section>
      )}
    </div>
  )
}

function UserInfo({ info }: { info: RENTALS["agent"]["user"] }) {
  return (
    <div>
      address :  {info.addresses.active_address}
      phone number : {info.phoneNum}
      email : {info.email}
    </div>
  )
}