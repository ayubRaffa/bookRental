import { AddUserAdresses } from "../userAddress"
import Dialog from "./Dialog"
import LoaderDiv from "../loadersMaterials/LoaderDiv"
import { useEffect, useMemo, useState } from "react"
import { BookDetailsOptions } from "@/lib/Queries/booksQueries"
import { Link, useNavigate, useRouteContext } from "@tanstack/react-router"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { bookRentFn, bookReturnFn, CancelBorrowFn, JoinWaitLitFn } from "@/lib/userQueries/userMutateOptions"
import { LuCheckCircle, LuXCircle } from "react-icons/lu"
import { ErrorC } from "../errs/ErrorC"
import { newUserData } from "@/lib/user"
import { plans } from "../../../../utils/constants"
import { UserRentingStatsOptions } from "@/lib/Queries/userQueries"
import { FaExchangeAlt, FaShippingFast } from "react-icons/fa"
import { TbTruckReturn } from "react-icons/tb"
// import "react-datepicker/dist/react-datepicker.css";
import { MdOutlineCollectionsBookmark } from "react-icons/md"

import { add } from "date-fns"
import { USER } from "../../../../@types/types"
import { IoHourglass, IoThumbsUpSharp } from "react-icons/io5"
import { GiBookshelf, GiCardExchange } from "react-icons/gi"
import { Address } from "../address/Adresse"
import { PiSealCheck } from "react-icons/pi"
import UserAddressString from "../address/UserAddressString"
import { PickUpDate } from "../PickUpDate"
import { RiArticleLine } from "react-icons/ri"
import { AddUserInfo } from "../AddUserInfo"
import { GrTransaction } from "react-icons/gr"
import { t } from "i18next"
export function BookRents({ book_id }: {
  book_id: string,
  // swapWith_id?: string
}) {

  // useTranslation(["rentals"])

  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })

  const { data, isSuccess } = useQuery(BookDetailsOptions(book_id))

  const { data: rentsStats } = useQuery(UserRentingStatsOptions(user.info, true))
  const activeAddress = useMemo(() => user.info?.addresses.list.find(e => e.id === user.info?.addresses.active_address), [user.info?.addresses.active_address, user.info?.addresses.list])
  const activePlan = useMemo(() => plans.find(e => e.payPal_plan_id === user.info?.subscription?.payPal_plan_id), [user.info?.subscription?.payPal_plan_id])
  const bookInHistory = useMemo(() => user.info?.rental_history.find(e => e.bookInfo?.book_id === book_id), [book_id, user.info?.rental_history])

  useEffect(() => {
    if (rentsStats)
      dispatch!((oldData) => newUserData(oldData).RentsStats({
        concurrentRentes: activePlan ? activePlan.max_concurrent_books - rentsStats.concurrentRentes : 0,
        rentsInPeriod: activePlan ? activePlan.max_books_per_month - rentsStats.rentsInPeriod : 0
      }))
  }, [activePlan, dispatch, rentsStats])


  const [OnSuccessElement, setOnSuccess] = useState<JSX.Element>(<></>)


  if (!isSuccess) return <LoaderDiv loader={"bars"} />

  return (

    <div className={"flex flex-col justify-between grow "}>
      <div className={"grow basis-full"}>
        {/* <div className={"flex items-center gap-2 justify-center"}>
          <LuBookKey />
          <small>borrow/return</small>
        </div> */}
        <div className={"flex flex-col gap-8 py-4 max-h-[60vh] lg:max-h-[70vh]  overflow-scroll "}>
          <div className={"flex items-center gap-2 justify-between border-b py-2"}>
            <strong className="">
              {data.book.details.title}
            </strong>
            {data.book.isCopyAvailable ? (
              <div className={"flex gap-2 items-center"}>
                <span className="text-accent">available</span>
                <LuCheckCircle className="text-accent  size-5" />
              </div>
            ) : (
              <div className={"flex flex-col gap-2 justify-center items-center"}>
                <div className={"flex gap-2 items-center"}>
                  <LuXCircle className='stroke-teint' />
                  <span className={"text-teint"}>unavailable</span>
                </div>
                {/* <span className='text-teint  underline underline-offset-2'>join list</span> */}
              </div>
            )}
          </div>

          <div className={""}>
            {
              bookInHistory?.status === "pending"
                ? <PendingRequest rent_id={bookInHistory._id} />
                : bookInHistory?.status === "reading"
                  ? <ReturnBook
                    setOnSuccess={setOnSuccess}
                    activeAddress={activeAddress!}
                    rent_id={bookInHistory._id} />
                  : bookInHistory?.status === "delivering"
                    ? <DeliveringBook />
                    // : bookInHistory?.status === "canceled"
                    //   ? <CanceledRequest />
                    : bookInHistory?.status === "returning"
                      ? <ReturningBook />
                      : data.book.isCopyAvailable
                        ? <BorrowBook
                          setOnSuccess={setOnSuccess}
                          activeAddress={activeAddress!}
                          book_id={book_id}
                          // swapWith_id={swapWith_id}
                          borrowAgain={bookInHistory?.status === "returned"} />
                        : <JoinWaitingList book_id={book_id} />
            }
          </div>
          {OnSuccessElement}
        </div>
      </div>
      <div className={"flex items-center gap-2 justify-between border-t "}>
        <div className={"flex items-center gap-2 "}>
          <span>
            {user.rentingStats?.rentsInPeriod || "0"}
          </span>
          <small className={"max-w-36"}>
            {t('rentals:bltbtm')}
          </small>
        </div>
        <div className={"flex items-center gap-2 "}>
          <span>
            {rentsStats && activePlan ? activePlan.max_concurrent_books - rentsStats.concurrentRentes : 0}
          </span>
          <small className={"max-w-36"}>
            {t('rentals:baat')}
          </small>

        </div>

      </div>
    </div>
  )


}




function ReturnBook({ activeAddress, rent_id, setOnSuccess }: {
  setOnSuccess: React.Dispatch<React.SetStateAction<JSX.Element>>
  rent_id: string, activeAddress: USER["client"]["addresses"]["list"][number]
}) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })
  const [date, setDate] = useState<Date>(add(new Date(), {
    days: 1,
  }))
  const navigate = useNavigate()
  const bookReturnMutation = useMutation({
    mutationFn: bookReturnFn,
    onSuccess(_, variables) {
      dispatch!(old => newUserData(old).rentalsHistory({
        status: "returning",
        returnDate: variables.returnDate,
        request_Return_on: new Date().toISOString(),
        // requestReturn_on: ""
      }))

    },
  })

  useEffect(() => {
    if (bookReturnMutation.isSuccess)
      setOnSuccess(() =>
        <Dialog show onClose={() => {
          setOnSuccess(<></>)
          bookReturnMutation.reset()
        }}>
          <div className={"flex flex-col gap-3"}>
            <div className={"flex gap-2"}>
              <PiSealCheck className={"text-green-700 size-10"} />
              <h3>
                {t('rentals:niceReading')}
              </h3>
            </div>
            <h4 className={"flex gap-2 items-center py-2"}>
              {t('rentals:odawcysftr')}
            </h4>
            <Link className={"underline underline-offset-2 flex gap-2 items-center"}
              to={"/books/filter"} search={{ sortBy: "recently-added" }} state={{ __tempKey: location.pathname }}>
              <GiBookshelf className="text-accent" />
              <em>
                {
                  t('rentals:latestAdditions')
                }
              </em>
            </Link>
            <Link to={"/user/rentals"} className={"underline flex justify-end items-center gap-2 mt-8"}>
              <span>
                {t('rentals:trp')}
              </span>
            </Link>
          </div>
        </Dialog>
      )
  }, [bookReturnMutation, rent_id, navigate, setOnSuccess, user.info?.rental_history])

  return (
    <div className={"flex flex-col gap-8"}>
      <div>
        <div className={"flex items-center gap-2 "}>
          <small>
            {
              t('rentals:phoneNumber')
            }
          </small>
          <span>:</span>
          <AddUserInfo fields={"phoneNum"} />
        </div>
        <div className="flex items-center gap-2 px-0.5">
          <small>
            {t('rentals:returnDate')}
          </small>
          <span>:</span>
          <PickUpDate type={"borrow"} date={date} setDate={setDate} />
        </div>
        <div className="flex items-center gap-2 px-0.5">
          <small>
            {
              t('rentals:droppingAddress')
            }
          </small>
          <span>:</span>
          <AddUserAdresses />
        </div>
        {activeAddress ? (
          <Address active_address_id={user.info?.addresses.active_address} address={activeAddress} />
        ) : ""}

      </div>
      <div className={"my-4 py-4 self-center"}>
        {user.info?.subscription
          ? (
            <>
              {bookReturnMutation.isPending ? (
                <LoaderDiv loader={"dots"} accent />
              ) : (<>
                {
                  bookReturnMutation.isError ?
                    <ErrorC error={bookReturnMutation.error} reset={bookReturnMutation.reset} />
                    :
                    <button
                      className={"flex gap-2 items-center primaryBtn"}
                      onClick={() => {
                        bookReturnMutation.mutate({ rent_id, returnDate: date?.toDateString() })
                      }}>
                      <TbTruckReturn className={"size-6"} />
                      <strong className={" underline  capitalize"}>
                        {
                          t('rentals:returnBook')
                        }
                      </strong>
                    </button>
                }
              </>
              )}
            </>
          )
          : user.status === "loggedIn"
            ? <Link to={"/user/plans"} state={{ __tempKey: location.pathname }} className={"py-2 rounded-lg text-primary text-center bg-accent"}  >
              <strong className={" underline  capitalize"}>
                subscribe to borrow a copy now !
              </strong>
            </Link>
            : (
              <Link to={"/user/account"} state={{ __tempKey: location.pathname }} className={"py-2 px-4 rounded-lg text-primary text-center bg-accent"}  >
                <strong className={" underline  capitalize"}>
                  {
                    t('rentals:sighUpToBorrow')
                  }
                </strong>
              </Link>
            )}
      </div>
    </div>
  )
}

function PendingRequest({ rent_id }: { rent_id: string }) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })
  const [cancelReason, setCancelReason] = useState("")
  const [ShowCancelDialog, setShowCancelDialog] = useState(false)
  // const navigate = useNavigate()
  const queryClient = useQueryClient()
  const CancelBorrowMutation = useMutation({
    mutationFn: CancelBorrowFn,
    onSuccess(data, variables) {
      dispatch!(old => newUserData(old).rentalsHistory({
        _id: variables.rent_id,
        status: "canceled",
        canceled_on: new Date().toISOString()
      }))
      if (data.swappedWith)
        dispatch!(old => newUserData(old).rentalsHistory(data.swappedWith!))

      queryClient.invalidateQueries({ queryKey: ["book", user.info?.rental_history.find(e => e._id === rent_id)?.bookInfo?.book_id], exact: true, })


    },
  })


  return (
    <>
      <div className={"flex flex-col gap-12"}>
        <div className={"flex gap-2 justify-between"}>
          <small>
            status:
          </small>
          <em>
            pending...
          </em>
        </div>
        <p className={"px-3"}>
          {
            t('rentals:received&Pending')
          }
        </p>
        {CancelBorrowMutation.isPending
          ? (<LoaderDiv loader={"dots"} accent />)
          : CancelBorrowMutation.error
            ? (<ErrorC error={CancelBorrowMutation.error} reset={CancelBorrowMutation.reset} />) : (
              <button
                className={"underline p-2 self-center"}
                onClick={() => {
                  setShowCancelDialog(true)
                }}>
                <small>
                  {
                    t('rentals:cancelReq')
                  }
                </small>
              </button>
            )}
      </div>
      <Dialog show={ShowCancelDialog} setShow={setShowCancelDialog} >
        <div className={"flex flex-col gap-3"}>
          {
            t('rentals:whyCancelReq')
          }
          <textarea
            cols={100}
            rows={3}
            onChange={(e) => {
              setCancelReason(e.target.value)
            }}
            className="basis-full mx-4 w-full bg-transparent border rounded-lg p-2 pb-6"

            placeholder={" why would you like to cancel your book request?"}
            defaultValue={cancelReason}
          >
          </textarea>
          {CancelBorrowMutation.isPending
            ? <div className={"flex items-center justify-center"}><LoaderDiv loader={"dots"} accent /></div>
            : CancelBorrowMutation.error
              ? <ErrorC error={CancelBorrowMutation.error} reset={CancelBorrowMutation.reset} />
              : <button className={"underline"} onClick={() =>
                CancelBorrowMutation.mutate({ rent_id, cancelReason })
              }>
                <span>
                  {
                    t('rentals:cancelNow')
                  }
                </span>
              </button>}
        </div>
      </Dialog>
    </>
  )
}

function BorrowBook({ activeAddress, borrowAgain, book_id, setOnSuccess }: {
  setOnSuccess: React.Dispatch<React.SetStateAction<JSX.Element>>
  , book_id: string, borrowAgain?: boolean, activeAddress: USER["client"]["addresses"]["list"][number]
}) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })
  const queryClient = useQueryClient()
  const [date, setDate] = useState<Date>(add(new Date(), {
    days: 1,
  }))


  const [swapWith_title, setSwapWith_title] = useState("")
  const [deliveryNote, setDeliveryNote] = useState("")
  const navigate = useNavigate()
  const bookRentMutation = useMutation({
    mutationFn: bookRentFn,
    onSuccess(data) {
      dispatch!(old => newUserData(old).rentalsHistory(data.rent))
      if (data.swappedWith)
        dispatch!(old => newUserData(old).rentalsHistory(data.swappedWith!))

      queryClient.invalidateQueries({ queryKey: ["book", book_id], exact: true, })
    }
  })

  useEffect(() => {
    if (bookRentMutation.isSuccess)
      setOnSuccess(() => <Dialog show onClose={() => {
        setOnSuccess(<></>)
        bookRentMutation.reset()
      }}>
        <div className={"flex flex-col gap-3"}>
          <div className={"flex gap-2"}>
            <PiSealCheck className={"text-green-700 size-10"} />
            <h3>
              {
                t('rentals:nicelyDone')
              }
            </h3>
          </div>
          <h4 className={"flex gap-2 items-center py-2"}>
            {
              t('rentals:SuccessfullyBorrowed')
            } : {user.info?.rental_history.find((e) => e.bookInfo?.book_id === book_id)?.bookInfo?.title}
          </h4>

          <div className={"p-4"}>
            <div >
              <div>
                <p>
                  {
                    t('rentals:copyWillSentTo')
                  }
                </p>
                <small>:</small>
              </div>
              <UserAddressString className="px-4" />
            </div>
            <div className="">
              <div className={"flex gap-2"}>
                <p>
                  {
                    t('rentals:expectedDroppingDate')
                  }
                </p>
                <small>:</small>
              </div>
              //todo dropping address
            </div>

          </div>
          {
            swapWith_title && <p className={"p-2 font-bold"}>
              please ensure the book : ({swapWith_title}) is in good condition and ready for pickup
            </p>
          }
          <Link className={"underline underline-offset-2 flex gap-2 items-center"}
            to={"/books/filter"} search={{ sortBy: "recently-added" }}>
            <GiBookshelf className="text-accent" />
            <em>
              {
                t('rentals:latestAdditions')
              }
            </em>
          </Link>
          <Link to={"/user/rentals"} className={"underline underline-offset-2 flex gap-2 items-center"}>
            <GrTransaction className={"size-5 text-accent"} />
            <em>
              {
                t('rentals:rentPage')
              }
            </em>
          </Link>
          <b >
            {
              t('rentals:happyReading')
            }
          </b>
        </div>
      </Dialog>)
  }, [bookRentMutation, book_id, navigate, setOnSuccess, swapWith_title, user.info?.rental_history])

  // if (bookRentMutation.isSuccess) return (

  // )

  return (
    <div className={"flex flex-col gap-8 "}>
      <div className={"flex flex-col gap-2 "}>
        <div className={"flex items-center gap-2 "}>
          <small>
            {
              t('rentals:phoneNumber')
            }
          </small>
          <span>:</span>
          <AddUserInfo fields={"phoneNum"} />
        </div>
        <div className="flex items-center gap-2 px-0.5">
          <small>
            {
              t('rentals:borrowDate')
            }
          </small>
          <span>:</span>
          <PickUpDate type={"borrow"} date={date} setDate={setDate} />
        </div>
        <div className="flex items-center gap-2 px-0.5">
          <small>
            {t('rentals:droppingAddress')}
          </small>
          <span>:</span>
          <div className="flex items-center gap-2 px-0.5">
            <AddUserAdresses />
          </div>
        </div>
        {activeAddress ? (
          <Address active_address_id={user.info?.addresses.active_address} address={activeAddress} />
        ) : ""}
        <div className="flex items-center gap-2 px-0.5 flex-wrap">
          <small>
            {
              t('rentals:deliveryNote')
            }
          </small>
          <span>:</span>
          <textarea
            cols={100}
            rows={3}
            onChange={(e) => {
              setDeliveryNote(e.target.value)
            }}
            className="basis-full mx-4 w-full bg-transparent border rounded-lg p-2 pb-6"
            placeholder={"any extra details for the delivery agency to ensure a smooth delivery (e.g., landmarks, preferred time, etc.)"}
            defaultValue={deliveryNote}
          >
          </textarea>
        </div>

      </div>
      <div className={"my-4 py-4 self-center"}>
        {user.info?.subscription
          ? <>
            {bookRentMutation.isPending ? (
              <LoaderDiv loader={"dots"} accent />
            ) : (<>
              {
                bookRentMutation.isError ?
                  <ErrorC error={bookRentMutation.error} reset={bookRentMutation.reset} />
                  : user.rentingStats?.concurrentRentes ? <>
                    <button
                      className={"mx-auto  flex gap-2 items-center primaryBtn"}
                      onClick={() => {
                        bookRentMutation.mutate({
                          book_id,
                          deliveryNote,
                          droppingDate: date?.toISOString(),
                          swapWith_id: null
                        })
                      }}>
                      <FaShippingFast className={"size-5"} />
                      <strong className={" underline  capitalize"}>
                        {borrowAgain
                          ? t('rentals:borrowAgain')
                          : t('rentals:borrowCopy')}
                      </strong>
                    </button>
                  </> : !user.info.rental_history.find(e => e.status === "reading") && <>
                    <div className={"flex flex-col gap-2"}>
                      <em>
                        {
                          t('rentals:waitUntil')
                        }
                      </em>
                      <div className={"flex justify-between items-center gap-2"}>
                        <Link to={"/user/rentals"} className={"underline flex gap-2 items-center grow basis-0"}>
                          <span>
                            {
                              t('rentals:rentPage')
                            }
                          </span>
                          <FaExchangeAlt className={"text-accent"} />
                        </Link>
                        <Link to={"/user/revisePlan"} className={"underline flex gap-2 items-center grow basis-0"}>
                          <RiArticleLine className={"text-accent size-7"} />
                          <span>
                            {
                              t('rentals:upgradeForMore')
                            }
                          </span>
                        </Link>
                      </div>
                    </div>
                  </>
              }
              {user.info.rental_history.map(e => (
                e.status === "reading" && <div>
                  <button
                    className={"mx-auto  flex gap-2 items-center px-10 py-2 rounded-2xl"}
                    onClick={() => {
                      setSwapWith_title(e.bookInfo!.title)
                      bookRentMutation.mutate({
                        book_id,
                        deliveryNote,
                        droppingDate: date?.toISOString(),
                        swapWith_id: e._id
                      })
                    }}>
                    <GiCardExchange className={"size-5"} />
                    <em>
                      <strong className={" underline  capitalize"}>
                        {
                          t('rentals:swapWith')
                        } :{e.bookInfo?.title}
                      </strong>
                    </em>
                  </button>
                </div>
              ))}
            </>

            )}
          </>
          : user.status === "loggedIn"
            ? <Link to={"/user/plans"} state={{ __tempKey: location.pathname }} className={"py-2 rounded-lg text-primary text-center bg-accent"}  >
              <strong className={" underline  capitalize"}>
                {
                  t('rentals:subToBorrow')
                }
              </strong>
            </Link>
            : (
              <Link to={"/user/account"} state={{ __tempKey: location.pathname }} className={"py-2 px-4 rounded-lg text-primary text-center bg-accent"}  >
                <strong className={" underline  capitalize"}>
                  {
                    t('rentals:sighUpToBorrow')
                  }
                </strong>
              </Link>
            )}
      </div>

    </div >
  )
}

function DeliveringBook() {
  return (
    <div>
      <em>
        {
          t('rentals:beingDelivered')
        }
      </em>
    </div>
  )

}
function ReturningBook() {
  return (
    <div className={"flex flex-col gap-12"}>
      <div className={"flex gap-2 justify-between"}>
        <div className={"flex gap-2"}>
          <small>
            {
              t('status')
            }
          </small>
          <small>:</small>
        </div>
        <em>
          {
            t('rentals:returning')
          }
        </em>
      </div>
      <div>
        <p>
          {
            t('rentals:weHaveReceivedBookReturn')
          }
        </p>
        <strong className={"flex gap-2 items-center"}>
          {
            t('greatWork')
          } <IoThumbsUpSharp />
        </strong>
      </div>
      <div>
        <p>
          {
            t('rentals:readyNextRead?')
          }
        </p>
        <Link to={"/books/filter"}
          className={"flex gap-2 items-center underline "}>
          <small>{
            t('browseCollection')
          }</small>
          <MdOutlineCollectionsBookmark />
        </Link>
      </div>
    </div>
  )

}


function JoinWaitingList({ book_id }: { book_id: string }) {
  const [user, dispatch] = useRouteContext({
    from: '__root__', select(search) {
      return search.userState
    },
  })
  const joinWaitingListMutation = useMutation({
    mutationFn: JoinWaitLitFn,
    onSuccess(data, variables) {
      dispatch!(oldData => newUserData(oldData).waitList({
        _id: data.insertedId,
        book_id: variables.book_id,
      }))
    },
  })

  return (
    <div className={"flex flex-col gap-y-12 items-center"}>

      <p>
        {
          t('rentals:bookUnavailable')
        }
      </p>
      <div>
        {user.status !== "loggedIn"
          ? <Link to={"/user/account"} state={{ __tempKey: location.pathname }}
            className={"mx-auto my-4 flex gap-2 items-center primaryBtn"}
          >
            <IoHourglass className={"size-5"} />
            <strong className={" underline  capitalize"}>
              {
                t('rentals:signUpToJoinList')
              }
            </strong>
          </Link>
          : user.info?.waitList?.find(e => e.book_id === book_id)
            ? <>
              <p className={"p-4"}>
                {
                  t('rentals:addedToList')
                }
              </p>
            </> : joinWaitingListMutation.isPending
              ? <LoaderDiv loader={"dots"} accent />
              : joinWaitingListMutation.error
                ? <ErrorC error={joinWaitingListMutation.error} reset={joinWaitingListMutation.reset} />
                : <button
                  className={"mx-auto my-4 flex gap-2 items-center primaryBtn"}
                  onClick={() => {
                    joinWaitingListMutation.mutate({ book_id })
                  }}>
                  <IoHourglass className={"size-5"} />
                  <strong className={" underline  capitalize"}>
                    {
                      t('rentals:joinList')
                    }
                  </strong>
                </button>
        }

      </div>
    </div>
  )
}


