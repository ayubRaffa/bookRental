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
import { useTranslation } from 'react-i18next'
export const Route = createFileRoute('/user/rentals')({
  component: C,
})

function C() {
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
      title={'rentals'}
      icon={<CgArrowsExchangeAlt />}
    >
      {/* {user.info?.rental_history[0]._id} */}
      <div className=" flex flex-col gap-6">
        <h1 className="self-center">rents history</h1>
        <p className="text-center  self-center">
          track all your rented books in one place.
          <br />
          here, you can see your curent rentals, returns, and your renting
          history.
          <br />
          Stay updated on pending requests, active reads, and past rentals.
        </p>
        {!userInfo?.subscription?._id ? (
          <div
            className={
              'flex flex-col gap-4 justify-center items-center mx-auto max-w-sm py-8'
            }
          >
            <GiSecretBook className={'size-20  opacity-50'} />
            <p className={'text-center'}>
              once you subscribe, all your book rentals will be displayed here!
            </p>
            <Link
              to={'/user/plans'}
              state={{ __tempKey: "inactiveSub" + location.pathname }}
              className={'underline underline-offset-2 flex gap-2 items-center'}
            >
              <IoIosUnlock className="text-accent" />
              <em>
                <span>subscribe now</span>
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
  const { i18n: { language } } = useTranslation(["rentals"])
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
            'flex flex-col gap-4 justify-center items-center mx-auto max-w-sm py-8'
          }
        >
          <TbBooksOff className={'size-20  opacity-50'} />
          <p className={'text-center'}>borrow your first book now!</p>
          <Link
            to={'/books/filter'}
            state={{ __tempKey: location.pathname }}
            className={'underline underline-offset-2 flex gap-2 items-center'}
          >
            <MdOutlineCollectionsBookmark className="text-accent" />
            <em>
              <span>browse collection</span>
            </em>
          </Link>
        </div>
      ) :
        <>
          {history.reading && (
            <Section icon={<BiBookReader />} title={'books reading'}>
              {history.reading?.map((e) => (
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
                      <em>reading ...</em>
                    </div>
                    <div className={'flex gap-2'}>
                      <small>requested in</small>
                      <small>:</small>
                      <span>
                        {e.requested_on &&
                          formatDistanceToNow(e.requested_on!, {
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
                    {/* <b className={"pt-4"}>
                    "your book is on its way! Our delivery agency wll contact you soon. Enjoy your read!"
                  </b> */}
                    {e.swapWith_id ? (
                      <>
                        <em>
                          waiting for the exchange with the book:{' '}
                          {
                            userHistory?.find((e) => e._id === e.swapWith_id)
                              ?.bookInfo?.title
                          }
                        </em>

                        {/* <BorrowDialogContainer
                      btn={false}
                      active={swapWithDialog}
                      setActive={setSwapWithDialog}
                      book_id={userHistory.find(
                        (e) => e._id === e.swapWith_id,
                      )?.bookInfo?.book_id}
                    // swapWith_id={e.bookInfo?.book_id}
                    /> */}
                      </>
                    ) : (
                      <div className={'py-6'}>
                        <small>
                          {/* //todo */}
                          finished reading ?
                        </small>
                        <ul className={'list-inside list-disc px-4'}>
                          <li>
                            <Link
                              className={'underline underline-offset-2 text-accent'}
                              to="/books/filter"
                              search={{ sortBy: 'recently added' }}
                            >
                              <span>exchange for another, explore new books</span>
                            </Link>
                          </li>
                          <li>
                            <button
                              onClick={() => {
                                setBook_id(e.bookInfo?.book_id)
                                setRentsDialogContainer(true)
                              }}
                              className={'py-2 underline underline-offset-2'}
                            >
                              <small>return book</small>
                            </button>
                          </li>
                        </ul>
                      </div>
                    )}
                    {/* //todo {e.copy_id} */}
                  </div>
                  {/* <BorrowDialogContainer
                active={ReturnBookDialog}
                setActive={setReturnBookDialog}
                btn={false}
                book_id={e.bookInfo?.book_id}
              // swapWith_id={e.swapWith_id}
              /> */}
                </div>
              ))}
            </Section>
          )}

          {history.returned && (
            <Section icon={<TbTruckReturn />} title={'finished reading books'}>
              {history.returned?.map((e) => (
                <div key={`user.info?.rental_history.${e._id}`}>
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
                      <em>returned ...</em>
                    </div>
                    <div className={'flex gap-2'}>
                      <small>requested in</small>
                      <small>:</small>
                      <span>
                        {e.requested_on &&
                          formatDistanceToNow(e.requested_on!, {
                            addSuffix: true /* locale */,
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
                            addSuffix: true /* locale */,
                            locale: LANGUAGES.find((e) => (e.code === language))?.locale,

                          })}
                      </span>
                    </div>

                    {/* //todo {e.copy_id} */}
                  </div>
                  <button
                    onClick={() => {
                      setRentsDialogContainer(true)
                      setBook_id(e.bookInfo?.book_id)
                    }}
                  >
                    <span>want to read it again ?</span>
                  </button>
                </div>
              ))}
            </Section>
          )}

          {history.canceled && (
            <Section icon={<TbClockCancel />} title={'canceled requests'}>
              {history.canceled?.map((e) => (
                <div key={`user.info?.rental_history.${e._id}`}>
                  <div>
                    <img
                      className="rounded-l rounded-r-lg  w-full h-full shadow-2xl shadow-accent-light "
                      src={`${baseUrls.imageUrl}${e.bookInfo?.imageUrl}`}
                      alt={e.bookInfo?.title}
                      loading="lazy"
                      sizes="(max-width:680px) 90vw, 33vw"
                    />
                    <span>{e.bookInfo?.title}</span>
                  </div>
                  <div>
                    <small>canceled on</small>
                    <small>:</small>
                    <span>{e.canceled_on}</span>
                  </div>
                </div>
              ))}
            </Section>
          )}

          {history.pending && (
            <Section icon={<MdPendingActions />} title={'pending books'}>
              <>
                <p className={'text-sm p-2'}>
                  {/* here, you'll find all the books you've requested that are
                  currently being processed. Once your request it confirmed, your
                  book will be shipped and on its way o you!
                  <br />
                  <br /> */}
                  {/* if you change your mind, you can cancel your request while thee book is still in this stage. keep an eye on your status update to stay informaed about your rentals. */}
                </p>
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
                                userHistory?.find((p) => p._id === e.swapWith_id)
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
                        <button
                          className={'underline text-start '}
                          onClick={() => {
                            setRentsDialogContainer(true)
                            setBook_id(e.bookInfo?.book_id)
                          }}
                        >
                          <small>cancel request</small>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </>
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
                            userHistory?.find((p) => p._id === e.swapWith_id)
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
                  </div>
                </div>
              ))}
            </Section>
          )}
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
                    <b className={"pt-4"}>
                      "get your book ready! Our delivery agency will contact you soon. good reading!"
                    </b>
                    {e.swapWith_id ? (
                      <>
                        <em>
                          waiting for the exchange with the book:{' '}
                          {
                            userHistory?.find((e) => e._id === e.swapWith_id)
                              ?.bookInfo?.title
                          }
                        </em>
                      </>
                    ) : (
                      <div className={'py-6'}>

                      </div>
                    )}
                    {/* //todo {e.copy_id} */}
                  </div>
                </div>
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



