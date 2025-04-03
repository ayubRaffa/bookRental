import { Section } from '@/components/Section'
import { createFileRoute, Link, useRouteContext } from '@tanstack/react-router'
import { baseUrls, LANGUAGES } from '../../../../utils/constants'
import { useMemo, useState } from 'react'
import { USER } from '../../../../@types/types'
// import RefreshRentHistory from '@/components/RefreshBtn'
import { formatDistanceToNow } from 'date-fns'
import BorrowDialogContainer from '@/ui/BorrowDialogContainer'
import { GiSecretBook } from 'react-icons/gi'
import { CgArrowsExchangeAlt } from 'react-icons/cg'
import { IoIosUnlock } from 'react-icons/io'
import { MdOutlineCollectionsBookmark, MdPendingActions } from 'react-icons/md'
import { BiBookReader } from 'react-icons/bi'
import {
  TbBooksOff,
  TbClockCancel,
  TbTruckDelivery,
  TbTruckReturn,
} from 'react-icons/tb'
import { RefreshRentHistory } from '@/components/RefreshBtn'
import { Trans, useTranslation } from 'react-i18next'
import { t } from 'i18next'
import { Fragment } from 'react'


export const Route = createFileRoute('/user/rentals')({
  component: C,
})

function C() {
  useTranslation(["rentals"])

  const userInfo = useRouteContext({
    from: '__root__',
    select(search) {
      return search.userState[0].info
    },
  })
  return (
    <Section
      noWrap
      noBorder
      title={t('rentals:header')}
      icon={<CgArrowsExchangeAlt />}
    >
      {/* {user.info?.rental_history[0]._id} */}
      <div className=" flex flex-col gap-6">
        <h1 className="self-center">
          {
            t('rentals:rentsHistory')
          }
        </h1>
        <p className="text-center  self-center">
          <Trans i18nKey='rentals:subHeader' components={{ br: <br /> }}></Trans>
        </p>
        {!userInfo?.subscription?._id ? (
          <div
            className={
              "flex flex-col gap-4 justify-center items-center mx-auto max-w-sm py-8"
            }
          >
            <GiSecretBook className={"size-20  opacity-50"} />
            <p className={"text-center"}>
              {
                t('rentals:onesSubscribed')
              }
            </p>
            <Link
              to={"/user/plans"}
              state={{ __tempKey: "inactiveSub" + location.pathname }}
              className={"underline underline-offset-2 flex gap-2 items-center"}
            >
              <IoIosUnlock className="text-accent" />
              <em>
                <span>
                  {
                    t('rentals:subscribeNow')
                  }
                </span>
              </em>
            </Link>
          </div>
        ) : (
          <RentsHistory />
        )}
      </div>
    </Section>
  )
}

function RentsHistory() {
  const userHistory = useRouteContext({
    from: '__root__',
    select(search) {
      return search.userState[0].info?.rental_history
    },
  })
  const history = useMemo(() => {
    const h: Partial<
      Record<
        USER['client']['rental_history'][number]['status'],
        USER['client']['rental_history']
      >
    > = {}
    userHistory?.forEach((e) => {
      if (h[e.status]) h[e.status]?.unshift(e)
      else h[e.status] = [e]
    })
    return h
  }, [userHistory])

  const [showRentsDialogContainer, setRentsDialogContainer] = useState(false)
  const [book_id, setBook_id] = useState('')

  const [, reRender] = useState(false)


  return (
    <>
      <RefreshRentHistory reRender={reRender} autoRefresh />
      {!Object.values(history).find((e) => !!e) ? (
        <div
          className={
            "flex flex-col gap-4 justify-center items-center mx-auto max-w-sm py-8"
          }
        >
          <TbBooksOff className={"size-20  opacity-50"} />
          <p className={"text-center"}>
            {
              t('rentals:byfbn')
            }
          </p>
          <Link
            to={"/books/filter"}
            state={{ __tempKey: location.pathname }}
            className={"underline underline-offset-2 flex gap-2 items-center"}
          >
            <MdOutlineCollectionsBookmark className="text-accent" />
            <em>
              <span>
                {
                  t('browseCollection')
                }
              </span>
            </em>
          </Link>
        </div>
      ) :
        <>
          {history.reading && (
            <Section icon={<BiBookReader />} title={t('rentals:sections.reading')}>
              {history.reading?.map((e) => (
                <Fragment key={`user.info?.rental_history.${e._id}`}                >
                  <RentInf rent={e} >
                    <div className={"py-4"}>
                      <small>
                        {/* //todo */}
                        {
                          t('rentals:finishedReading?')
                        }
                      </small>
                      <ul className={"list-inside list-disc px-4"}>
                        <li>
                          <Link
                            className={"underline underline-offset-2 text-accent"}
                            to="/books/filter"
                            search={{ sortBy: "recently-added" }}
                          >
                            <span>
                              {
                                t('rentals:efaenb')
                              }
                            </span>
                          </Link>
                        </li>
                        <li>
                          <button
                            onClick={() => {
                              setBook_id(e.bookInfo?.book_id)
                              setRentsDialogContainer(true)
                            }}
                            className={"py-2 underline underline-offset-2"}
                          >
                            <small>
                              {
                                t('rentals:returnBook')
                              }
                            </small>
                          </button>
                        </li>
                      </ul>
                    </div>
                  </RentInf>
                </Fragment>
              ))}
            </Section>
          )}

          {history.returned && (
            <Section icon={<TbTruckReturn />} title={t('rentals:sections.finished')}>
              {history.returned?.map((e) => (
                <Fragment key={`user.info?.rental_history.${e._id}`}>
                  <RentInf rent={e}>
                    <div className={"py-4"}>
                      <button
                        onClick={() => {
                          setRentsDialogContainer(true)
                          setBook_id(e.bookInfo?.book_id)
                        }}
                      >
                        <span>
                          {
                            t('rentals:readAgain')
                          }
                        </span>
                      </button>
                    </div>
                  </RentInf>
                </Fragment>
              ))}
            </Section>
          )}

          {history.canceled && (
            <Section icon={<TbClockCancel />} title={t('rentals:sections.canceled')}>
              {history.canceled?.map((e) => (
                <Fragment key={`user.info?.rental_history.${e._id}`}>
                  <RentInf rent={e}>
                    <div className={"py-4"}>
                      <small>
                        {
                          t('rentals:canceledOn')
                        }
                      </small>
                      <small>:</small>
                      <span>{e.canceled_on}</span>
                    </div>
                  </RentInf>
                </Fragment>
              ))}
            </Section>
          )}

          {history.pending && (
            <Section icon={<MdPendingActions />} title={t('rentals:sections.pending')}>
              <>
                {history.pending?.map((e) => (
                  <Fragment key={`user.info?.rental_history.${e._id}`}   >
                    <RentInf rent={e}>
                      <div className={"py-4"}>
                        {e.swapWith_id ? (
                          <em>
                            {
                              t('rentals:wftewtb;')
                            }
                            {":"}
                            <strong>
                              {
                                userHistory?.find((p) => p._id === e.swapWith_id)
                                  ?.bookInfo?.title
                              }
                            </strong>
                          </em>
                        ) : (
                          <></>
                        )}
                        <b className={"pt-4"}>
                          {
                            t('rentals:requestBeingProcessed')
                          }
                        </b>
                        <button
                          className={"underline text-start "}
                          onClick={() => {
                            setRentsDialogContainer(true)
                            setBook_id(e.bookInfo?.book_id)
                          }}
                        >
                          <small>
                            {
                              t('rentals:cancelReq')
                            }
                          </small>
                        </button>
                      </div>
                    </RentInf>

                  </Fragment>
                ))}
              </>
            </Section>
          )}

          {history.delivering && (
            <Section icon={<TbTruckDelivery />} title={t('rentals:sections.delivering')}>
              {history.delivering?.map((e) => (
                <Fragment key={`user.info?.rental_history.${e._id}`}  >
                  <RentInf rent={e}>
                    <div className={"py-4"}>
                      <b className={"pt-4"}>
                        {
                          t('rentals:bookOnItsWay')
                        }
                      </b>
                      {e.swapWith_id ? (
                        <div>
                          <em>
                            {
                              t('rentals:rtsw')
                            }
                            {" : "}
                            {
                              userHistory?.find((p) => p._id === e.swapWith_id)
                                ?.bookInfo?.title
                            }
                          </em>
                          <em className={"px-4"}>
                            <small>
                              {
                                t('rentals:ead')
                              }
                            </small>
                          </em>
                        </div>
                      ) : (
                        <></>
                      )}
                    </div>
                  </RentInf>
                </Fragment>
              ))}
            </Section>
          )}
          {history.returning && (
            <Section icon={<TbTruckReturn />} title={t('rentals:sections.returning')}>
              {history.returning?.map((e) => (
                <Fragment key={`user.info?.rental_history.${e._id}`} >
                  <RentInf rent={e}>
                    <div className={"py-4"}>
                      <b className={"pt-4"}>
                        {
                          t('rentals:gybr!')
                        }
                      </b>
                      {e.swapWith_id && (
                        <em>
                          {
                            t('rentals:wftewtb;')
                          }
                          {" : "}
                          {
                            userHistory?.find((e) => e._id === e.swapWith_id)
                              ?.bookInfo?.title
                          }
                        </em>
                      )}
                    </div>
                  </RentInf>
                </Fragment>
              ))}
            </Section>
          )}

          {book_id && (
            <BorrowDialogContainer
              btn={false}
              active={showRentsDialogContainer}
              setActive={setRentsDialogContainer}
              book_id={book_id}
            // swapWith_id={e.bookInfo?.book_id}
            />
          )}
        </>
      }

    </>
  )
}


function RentInf({ rent, children }: { children: JSX.Element | JSX.Element[] | string, rent: USER['client']['rental_history'][number] }) {
  const { i18n: { language } } = useTranslation(["rentals"])

  return (
    <div className={"flex gap-3"}>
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
      <div className={"flex gap-2 flex-col py-4"}>
        <div className={"flex  gap-2"}>
          <small>{
            t('status')
          }</small>
          <small>:</small>
          <em>
            {
              t(`RentalStatus.${rent.status}`)
            }
          </em>
        </div>
        {rent.requested_on ?
          <div className={"flex gap-4"}>
            <div className="flex gap-2">
              <small>{
                t('rentals:requestedIn')
              }</small>
              <small>:</small>
            </div>
            <span>
              {formatDistanceToNow(rent.requested_on!, {
                addSuffix: true,
                locale: LANGUAGES.find((e) => (e.code === language))?.locale,
              })}
            </span>
          </div>
          : ''}
        {rent.status === "delivering" && rent.dropping_Date_requested ?
          <div className={"flex gap-4"}>
            <div className="flex gap-2">
              <small>{
                t('rentals:deliveredIn')
              }</small>
              <small>:</small>
            </div>
            <span>
              {formatDistanceToNow(rent.dropping_Date_requested!, {
                addSuffix: true,
                locale: LANGUAGES.find((e) => (e.code === language))?.locale,
              })}
            </span>
          </div>
          : ''}
        {rent.canceled_on ?
          <div className={"flex gap-4"}>
            <div className="flex gap-2">
              <small>{
                t('rentals:canceledOn')
              }</small>
              <small>:</small>
            </div>
            <span>
              {formatDistanceToNow(rent.canceled_on!, {
                addSuffix: true,
                locale: LANGUAGES.find((e) => (e.code === language))?.locale,
              })}
            </span>
          </div>
          : ''}
        {rent.status === "returning" ?
          <div className={"flex gap-4"}>
            <div className="flex gap-2">
              <small>{
                t('rentals:returnDate')
              }</small>
              <small>:</small>
            </div>
            <span>
              {formatDistanceToNow(rent.returnDate!, {
                addSuffix: true,
                locale: LANGUAGES.find((e) => (e.code === language))?.locale,
              })}
            </span>
          </div>
          : ''}
        <div className={"flex gap-2 flex-col py-4"}>
          {children}
        </div>
      </div>
      {/* //todo {e.copy_id} */}

    </div>
  )
}


