import { AddUserAdresses, AddUserInfo } from "../userAddress"
import Dialog from "./Dialog"
import LoaderDiv from "../loadersMaterials/LoaderDiv"
import { useEffect, useMemo, useState } from "react"
import { BookDetailsOptions } from "@/lib/Queries/booksQueries"
import { Link, useNavigate, useRouteContext } from "@tanstack/react-router"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { bookRentFn, bookReturnFn, CancelBorrowFn } from "@/lib/userQueries/userMutateOptions"
import { LuBookKey, LuCheckCircle, LuXCircle } from "react-icons/lu"
import { ErrorC } from "../errs/ErrorC"
import { updateUser } from "@/lib/user"
import { plans } from "../../../../utils/constants"
import { UserRentingStatsOptions } from "@/lib/Queries/userQueries"
import { FaShippingFast } from "react-icons/fa"
import { TbTruckReturn } from "react-icons/tb"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { MdDateRange } from "react-icons/md"

import { add, formatDistanceToNow } from "date-fns"
import { USER } from "../../../../types"
import { IoHourglass } from "react-icons/io5"
import { GiFireworkRocket } from "react-icons/gi"
import { Address } from "../address/Adresse"
import { PiSealCheck } from "react-icons/pi"
import UserAddressString from "../address/UserAddressString"
export function BookRents({ book_id, swapWith_id }: {
  book_id: string,
  swapWith_id?: string
}) {

  const { userState: [user] } = useRouteContext({ from: "__root__" })

  const { data, isSuccess } = useQuery(
    BookDetailsOptions(book_id)
  )



  const { data: rentsStats } = useQuery(UserRentingStatsOptions(user.info))
  console.log("🚀 ~ rentsStats:", rentsStats)

  const activeAdresse = useMemo(() => user.info?.addresses.list.find(e => e.id === user.info?.addresses.active_address), [user.info?.addresses.active_address, user.info?.addresses.list])
  const activePlan = useMemo(() => plans.find(e => e.payPal_plan_id === user.info?.subscription?.payPal_plan_id), [user.info?.subscription?.payPal_plan_id])
  const bookInHistory = useMemo(() => user.info?.rental_history.find(e => e.bookInfo?.book_id === book_id), [book_id, user.info?.rental_history])


  useEffect(() => {
    updateUser(user).RentsStats({
      concurrentRentes: rentsStats && activePlan ? activePlan.max_concurrent_books - rentsStats.concurrentRentes : 0,
      rentsInPeriod: rentsStats && activePlan ? activePlan.max_books_per_month - rentsStats.rentsInPeriod : 0
    })
  }, [activePlan, rentsStats, user])



  if (!isSuccess) return <LoaderDiv loader={"bars"} />

  return (

    <div className={"flex flex-col justify-between grow "}>
      <div className={"grow basis-full"}>
        <div className={"flex items-center gap-2 justify-center"}>
          <LuBookKey />
          <small>borrow/return</small>
        </div>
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
                ? <CancelBorrowRequest rent_id={bookInHistory._id} />
                : bookInHistory?.status === "reading"
                  ? <ReturnCopy activeAdresse={activeAdresse!} rent_id={bookInHistory._id} />
                  : bookInHistory?.status === "delivering"
                    ? <DeliveringBook />
                    : bookInHistory?.status === "returned"
                      ? <BorrowBook
                        isCopyAvailable={data.book.isCopyAvailable}
                        activeAdresse={activeAdresse!}
                        book_id={book_id}
                        swapWith_id={swapWith_id}
                        borrowAgain />
                      : <BorrowBook
                        isCopyAvailable={data.book.isCopyAvailable}
                        activeAdresse={activeAdresse!}
                        swapWith_id={swapWith_id}
                        book_id={book_id} />
            }
          </div>

          {/* //todo return bk */}

        </div>
      </div>
      <div className={"flex items-center gap-2 justify-between border-t "}>
        <div className={"flex items-center gap-2 "}>
          <small>
            max concurrent books
          </small>
          <span>:</span>
          {user.rentingStats?.concurrentRentes || "0"}
        </div>
        <div className={"flex items-center gap-2 "}>
          <small>
            num books left
          </small>
          <span>:</span>
          {user.rentingStats?.rentsInPeriod || "0"}
        </div>
      </div>
    </div>
  )


}


function PickUpDate({ date, setDate, type }: {
  date: Date | null
  setDate: React.Dispatch<React.SetStateAction<Date>>
  type: "return" | "borrow"
}) {
  const tomorrow = add(new Date(), {
    days: 1,
  })
  const nextDate = add(new Date(), {
    days: 2,
  })
  const [show, setShow] = useState(false)
  return (
    <>
      {date ? (
        <>
          <span>
            {formatDistanceToNow(date, { addSuffix: true, })}
          </span>
          < button className={"underline"} onClick={() => {
            setShow(true)
          }}>
            <em>
              change
            </em>
          </button >
        </>
      ) : <>
        < button className={"underline"} onClick={() => {
          setShow(true)
        }}>
          <em>
            {type === "return" ? <>select return date</> : <>select borrow date</>}
          </em>
        </button >
      </>
      }
      <Dialog show={show} setShow={setShow}>
        <div>
          <span>
            {type === "return" ? <>choose when you prefer to return the book</> : <>choose when you prefer to receive the book</>}
          </span>
          <div className={"flex gap-4 flex-wrap py-4 items-center"}>
            <small>
              {type === "return" ? <>return book</> : <>deliver book</>}

            </small>
            <button className={`text-background rounded px-2 ${date?.toDateString() === tomorrow.toDateString() ? 'bg-accent ' : "bg-accent-light"}`} onClick={() => {
              setDate(tomorrow)
            }}>
              tomorrow
            </button>
            <small>
              or
            </small>
            <button className={`text-background rounded px-2 ${date?.toDateString() === nextDate?.toDateString() ? 'bg-accent ' : "bg-accent-light"}`} onClick={() => {
              setDate(nextDate)
            }}>
              the next date
            </button>
            <small>
              or select a pickup date
            </small>
            <label htmlFor="datePicker" className={"flex gap-2 items-center "}>
              <DatePicker
                className={`text-background rounded pb-0   ${date && date?.toDateString() !== nextDate?.toDateString() && date?.toDateString() !== tomorrow.toDateString() ? 'bg-accent ' : "bg-accent-light"}`}
                icon={<MdDateRange className={"text-white "} />}
                showIcon
                startDate={tomorrow}
                // popperClassName={"p-6 bg-red-600"}
                calendarClassName={"p-2"}
                dateFormat={"DD/MM/YYYY"}
                filterDate={(d: Date) => tomorrow <= d}
                selected={date} onChange={(d) => { if (!d) return; setDate(d) }} />
            </label>
          </div>
        </div>
      </Dialog>
    </>
  )
}

function ReturnCopy({ activeAdresse, rent_id }: { rent_id: string, activeAdresse: USER["client"]["addresses"]["list"][number] }) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })
  const [date, setDate] = useState<Date>(add(new Date(), {
    days: 1,
  }))
  const navigate = useNavigate()
  const bookReturnMutation = useMutation({
    mutationFn: bookReturnFn,
    onSuccess(data, variables) {
      dispatch!(old => updateUser(old).rentalsHistory({
        status: "returning",
        returnDate: variables.returnDate
      }))

    },
    onError(error) {
      console.log("🚀 ~ onError ~ error:", error)

    },
  })


  //todo
  if (bookReturnMutation.isSuccess) return (
    <Dialog show onClose={() => {
      navigate({ to: "/rentals", search: { bookToSwap: null } })
    }}>
      <div className={"flex flex-col gap-3"}>
        <h4 className={"flex gap-2 items-center py-2"}>
          <PiSealCheck className={"text-green-700"} />
          you have successfully borrowed :
        </h4>
        <div className={"px-4"}>
          <p>
            a copy will be sent to:
          </p>
          <UserAddressString className="px-4" />
        </div>
        <div className={"px-4"}>
          <p>
            expected dropping date
          </p>

        </div>
        <Link className={"px-4"}>
          happy reading
        </Link>
        <button className={"underline"} onClick={() => bookReturnMutation.reset()}>
          <span>
            return
          </span>
        </button>
      </div>
    </Dialog>
  )

  return (
    <div className={"flex flex-col gap-8"}>
      <div>
        <div className={"flex items-center gap-2 "}>
          <small>
            phone number
          </small>
          <span>:</span>
          <AddUserInfo fields={"phoneNum"} />
        </div>
        <div className="flex items-center gap-2 px-0.5">
          <small>
            return date
          </small>
          <span>:</span>
          <PickUpDate type={"borrow"} date={date} setDate={setDate} />
        </div>
        <div className="flex items-center gap-2 px-0.5">
          <small>
            dropping address
          </small>
          <span>:</span>
          <AddUserAdresses />
        </div>
        {activeAdresse ? (
          <Address active_address_id={user.info?.addresses.active_address} address={activeAdresse} />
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
                      className={"flex gap-2 items-center px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
                      onClick={() => {
                        bookReturnMutation.mutate({ rent_id, returnDate: date?.toDateString(), token: user.info!.token })
                      }}>
                      <TbTruckReturn className={"size-5"} />
                      <strong className={" underline  uppercase"}>
                        return book
                      </strong>
                    </button>
                }
              </>

              )}
            </>
          )
          : user.status === "loggedIn"
            ? <Link to={"/user/plans"} state={{ __tempKey: location.pathname }} className={"py-2 rounded-lg text-primary text-center bg-accent"}  >
              <strong className={" underline  uppercase"}>
                subscribe to borrow a copy now !
              </strong>
            </Link>
            : (
              <Link to={"/user/account"} state={{ __tempKey: location.pathname }} className={"py-2 px-4 rounded-lg text-primary text-center bg-accent"}  >
                <strong className={" underline  capitalize"}>
                  sign up to borrow a copy now !
                </strong>
              </Link>
            )}
      </div>
    </div>
  )
}

function CancelBorrowRequest({ rent_id }: { rent_id: string }) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })
  const navigate = useNavigate()
  const CancelBorrowMutation = useMutation({
    mutationFn: CancelBorrowFn,
    onSuccess(_, variables) {
      dispatch!(old => updateUser(old).rentalsHistory({
        _id: variables.rent_id,
        status: "canceled",
      }))

    },
    onError(error) {
      console.log("🚀 ~ onError ~ error:", error)

    },
  })

  if (CancelBorrowMutation.isSuccess) return (
    <Dialog show onClose={() => {
      navigate({ to: "/rentals", search: { bookToSwap: null } })
    }}>
      <div className={"flex flex-col gap-3"}>
        <h4 className={"flex gap-2 items-center py-2"}>
          <PiSealCheck className={"text-green-700"} />
          your book borrow request was successfully canceled

        </h4>
        <b>
          happy reading
        </b>
        <button className={"underline"} onClick={() => CancelBorrowMutation.reset()}>
          <span>
            return
          </span>
        </button>
      </div>
    </Dialog>
  )


  return (
    <div className={"flex flex-col gap-12"}>
      <div className={"flex gap-2 justify-between"}>
        <small>
          status:
        </small>
        <em>
          pending...
        </em>
      </div>
      {CancelBorrowMutation.isPending
        ? (<LoaderDiv loader={"dots"} accent />)
        : CancelBorrowMutation.error
          ? (<ErrorC error={CancelBorrowMutation.error} reset={CancelBorrowMutation.reset} />) : (
            <button
              className={"underline p-2 self-center"}
              onClick={() => {
                CancelBorrowMutation.mutate({ rent_id, token: user.info!.token })
              }}>
              <small>
                cancel request
              </small>
            </button>
          )}
    </div>
  )
}

function BorrowBook({ activeAdresse, borrowAgain, book_id, isCopyAvailable, swapWith_id }: { swapWith_id?: string, isCopyAvailable: boolean, book_id: string, borrowAgain?: boolean, activeAdresse: USER["client"]["addresses"]["list"][number] }) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })
  const queryClient = useQueryClient()
  const [date, setDate] = useState<Date>(add(new Date(), {
    days: 1,
  }))
  console.log("🚀 ~ BorrowBook ~ date:", date)
  const [deliveryNote, setDeliveryNote] = useState("")
  const navigate = useNavigate()
  const bookRentMutation = useMutation({
    mutationFn: bookRentFn,
    onSuccess(data, variables) {
      dispatch!(old => updateUser(old).rentalsHistory({ ...data, droppingDate: variables.droppingDate }))
      queryClient.invalidateQueries({ queryKey: ["book", book_id], exact: true, })

    },
    onError(error) {
      console.log("🚀 ~ onError ~ error:", error)

    },
  })

  if (bookRentMutation.isSuccess) return (
    <Dialog show onClose={() => {
      navigate({ to: "/rentals", search: { bookToSwap: null } })
    }}>
      <div className={"flex flex-col gap-3"}>
        <h4 className={"flex gap-2 items-center py-2"}>
          <PiSealCheck className={"text-green-700"} />
          you have successfully borrowed :
        </h4>
        <div className={"px-4"}>
          <p>
            a copy will be sent to:
          </p>
          <UserAddressString className="px-4" />
        </div>
        <div className="">
          <p>
            expected dropping date
          </p>
        </div>
        <b>
          happy reading
        </b>
        <button className={"underline"} onClick={() => bookRentMutation.reset()}>
          <span>
            return
          </span>
        </button>
      </div>
    </Dialog>
  )

  return (
    <div className={"flex flex-col gap-8 "}>
      <div className={"flex flex-col gap-2 "}>
        <div className={"flex items-center gap-2 "}>
          <small>
            phone number
          </small>
          <span>:</span>
          <AddUserInfo fields={"phoneNum"} />
        </div>
        <div className="flex items-center gap-2 px-0.5">
          <small>
            borrow date
          </small>
          <span>:</span>
          <PickUpDate type={"borrow"} date={date} setDate={setDate} />
        </div>
        <div className="flex items-center gap-2 px-0.5">
          <small>
            dropping address
          </small>
          <span>:</span>
          <Link to={"/user/account"} >
            <em className={"text-accent"}>
              <small>
                edit+
              </small>
            </em>
          </Link>
        </div>
        {activeAdresse ? (
          <Address active_address_id={user.info?.addresses.active_address} address={activeAdresse} />
        ) : ""}
        <div className="flex items-center gap-2 px-0.5 flex-wrap">
          <small>
            delivery note
          </small>
          <span>:</span>
          <textarea
            cols={100}
            rows={3}
            onChange={(e) => {
              setDeliveryNote(e.target.value)
            }}
            className="basis-full mx-4 w-full bg-transparent border rounded-lg p-2 pb-6"
            //todo
            placeholder={" us what you think about the game"}
            defaultValue={deliveryNote}
          >
          </textarea>
        </div>

      </div>
      <div className={"my-4 py-4 self-center"}>
        {user.info?.subscription
          ? !isCopyAvailable ? (
            <button
              className={"mx-auto  flex gap-2 items-center px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
              onClick={() => {
                //todo
                // bookRentMutation.mutate({ book_id, token: user.info!.token })
              }}>
              <IoHourglass className={"size-5"} />
              <strong className={" underline  capitalize"}>
                join waiting list
              </strong>
            </button>
          ) : (
            <>
              {bookRentMutation.isPending ? (
                <LoaderDiv loader={"dots"} accent />
              ) : (<>
                {
                  bookRentMutation.isError ?
                    <ErrorC error={bookRentMutation.error} reset={bookRentMutation.reset} />
                    : (user.rentingStats?.concurrentRentes || swapWith_id) && <>
                      {<button
                        className={"mx-auto  flex gap-2 items-center px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
                        onClick={() => {
                          bookRentMutation.mutate({
                            book_id,
                            token: user.info!.token,
                            deliveryNote,
                            droppingDate: date?.toISOString(),
                            swapWith_id: swapWith_id || null
                          })
                        }}>
                        <FaShippingFast className={"size-5"} />
                        <strong className={" underline  capitalize"}>
                          {borrowAgain ? <>borrow this book again</> : <>borrow a copy</>}
                        </strong>
                      </button>}
                    </>
                }
                {user.info.rental_history.find(e => e.status === "reading")
                  && <Link to={"/rentals"} search={{ bookToSwap: book_id }}>
                    <strong className={" underline  capitalize"}>
                      swap with this book
                    </strong>
                  </Link>}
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
                  sign up to borrow a copy now !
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
        the book is being delivered...
      </em>
    </div>
  )

}

