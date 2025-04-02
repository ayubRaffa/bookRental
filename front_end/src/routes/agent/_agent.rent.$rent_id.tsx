import { RentStatusUpdate } from '@/lib/agent/mutation'
import { RentsQuery } from '@/lib/agent/queries'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useParams } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { baseUrls, LANGUAGES } from '../../../../utils/constants'
import { formatDistanceToNow } from 'date-fns'
import { ErrorC } from '@/components/errs/ErrorC'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { TbTruckDelivery, TbTruckReturn } from 'react-icons/tb'
import { MdPendingActions } from 'react-icons/md'
import { Section } from '@/components/Section'
import {  UserInfo } from './_agent.rents'
import { rentStatus } from '@/utils/consts'

export const Route = createFileRoute('/agent/_agent/rent/$rent_id')({
  loader({ context: { queryClient }, params }) {
    return queryClient.ensureQueryData(RentsQuery(params.rent_id))
  },
  component: C,
})



function C() {
  const { rent_id } = useParams({ from: '/agent/_agent/rent/$rent_id' })
  const { i18n: { language } } = useTranslation("rentals")

  const rent = useSuspenseQuery(RentsQuery(rent_id)).data[0]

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

  const { icon, markAs, operation, title } = useMemo(() => {
    return rentStatus.find(f => f.status === rent.status)!
  }, [rent])

  return (
    <Section icon={icon} title={title}>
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
          <div className={'flex gap-2'}>
            <small>requested in</small>
            <small>:</small>
            <span>
              {rent.requested_on &&
                formatDistanceToNow(rent.requested_on, {
                  addSuffix: true,
                  locale: LANGUAGES.find((p) => (p.code === language))?.locale,
                })}
            </span>
          </div>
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
                mutate({ rent_id: rent._id, operation })
              }}
            >
              {isPending
                ? <LoaderDiv loader={"dots"} />
                : <span>{markAs}</span>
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

  )
}