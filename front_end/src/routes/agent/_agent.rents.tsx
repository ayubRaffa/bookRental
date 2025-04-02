import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { RENTALS } from '../../../../@types/types'
import { Section } from '@/components/Section'
import { MdPendingActions } from 'react-icons/md'
import { baseUrls, LANGUAGES } from '../../../../utils/constants'
import { formatDistanceToNow } from 'date-fns'
import { useTranslation } from 'react-i18next'
import { TbTruckDelivery, TbTruckReturn } from 'react-icons/tb'
import { RentStatusUpdate } from '@/lib/agent/mutation'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { RentsQuery } from '@/lib/agent/queries'
import { ErrorC } from '@/components/errs/ErrorC'
import { rentStatus } from '@/utils/consts'





export const Route = createFileRoute('/agent/_agent/rents')({
  loader({ context: { queryClient } }) {
    return queryClient.ensureQueryData(RentsQuery())
  },
  component: C,
})



function C() {
  const { i18n: { language } } = useTranslation("rentals")

  const { data } = useSuspenseQuery(RentsQuery())

  const [, reRender] = useState(false)

  const { mutate, error, isPending, reset } = useMutation({
    mutationFn: RentStatusUpdate,
    onSettled(data, error, variables, context) {
      console.log("🚀 ~ onSettled ~ data, error, variables, context:", data, error, variables, context)
    },
    onSuccess(data, variables, context) {
      reRender(e => !e)
    },
  })

  const rents = useMemo(() => {
    return data.map((rent) => {
      return {
        ...rent,
        v: rentStatus.find(f => f.status === rent.status)!
      }
    })
  }, [data])


  return (
    <div>
      {rents.map((rent) => {
        return <Section icon={rent.v.icon} title={rent.v.title}>
          <div
            key={`user.info?.rental_history.${rent._id}`}
            className={'flex gap-3'}
          >
            <div>
              <img
                className="rounded-l rounded-r-lg w-32  "
                src={`${baseUrls.imageUrl}${rent.bookInfo?.imageUrl}`}
                alt={rent.bookInfo?.title}
                loading="lazy"
                sizes="(max-width:680px) 40vw, 23vw"
              />
              <span>{rent.bookInfo?.title}</span>
            </div>
            <div className={'flex gap-2 flex-col py-4'}>
              <div className={'flex  gap-2'}>
                <small>status</small>
                <small>:</small>
                <em>{rent.status} ...</em>
              </div>
              {rent.requested_on && <div className={'flex gap-2'}>
                <small>requested in</small>
                <small>:</small>
                <span>
                  {formatDistanceToNow(rent.requested_on, {
                    addSuffix: true,
                    locale: LANGUAGES.find((p) => (p.code === language))?.locale,
                  })}
                </span>
              </div>}
              {rent.dropping_Date_requested && <div className={'flex gap-2'}>
                <small>delivered in</small>
                <small>:</small>
                <span>
                  {formatDistanceToNow(rent.dropping_Date_requested, {
                    addSuffix: true,
                    locale: LANGUAGES.find((e) => (e.code === language))?.locale,
                  })}
                </span>
              </div>}
              {rent.returnDate && <div className={'flex gap-2'}>
                <small>return in</small>
                <small>:</small>
                <span>
                  {formatDistanceToNow(rent.returnDate, {
                    addSuffix: true,
                    locale: LANGUAGES.find((e) => (e.code === language))?.locale,
                  })}
                </span>
              </div>}
              {rent.swapWith_id && (
                <div >
                  {/* <img src={rent.swapWith.bookInfo?.imageUrl} alt="" className={"size-16"} /> */}
                  <em>
                    waiting for the exchange with the book:{' '}
                    {
                      rent.swapWith.bookInfo?.title
                    }
                  </em>
                </div>
              )}
              {/* //todo {e.copy_id} */}
              {error ? <ErrorC error={error} reset={reset} />
                : <button
                  disabled={isPending}
                  className="primaryBtn"
                  onClick={() => {
                    mutate({ rent_id: rent._id, operation: rent.v.operation })
                  }}
                >
                  {isPending
                    ? <LoaderDiv loader={"dots"} />
                    : <span>{rent.v.markAs}</span>
                  }
                </button>
              }
              {error ? <ErrorC error={error} reset={reset} /> : <button
                disabled={isPending}
                className="secondaryBtn"
                onClick={() => {
                  mutate({ rent_id: rent._id, operation: "rejected" })
                }}
              >
                {isPending
                  ? <LoaderDiv loader={"dots"} />
                  : <span>cancel</span>
                }
              </button>}
            </div>
            <UserInfo info={rent.user} />

          </div>
        </Section>
      })}

    </div>
  )
}

export function UserInfo({ info }: { info: RENTALS["agent"]["user"] }) {
  return (
    <div>
      address :  {info.addresses.active_address}
      phone number : {info.phoneNum}
      email : {info.email}
    </div>
  )
}