import { AddUserAdresses, AddUserInfo, DeleteAddress, UpdateAddress } from "../userAddress"
import { Section } from "../Section"
import Dialog from "./Dialog"
import LoaderDiv from "../loadersMaterials/LoaderDiv"
import { useMemo, useState } from "react"
import { BookDetailsOptions } from "@/lib/Queries/booksQueries"
import { Link, useRouteContext } from "@tanstack/react-router"
import { useMutation, useQuery } from "@tanstack/react-query"
import { bookRentFn, bookReturnFn } from "@/lib/userQueries/userMutateOptions"
import { LiaShippingFastSolid } from "react-icons/lia";
import { LuBookKey, LuCheckCircle, LuXCircle } from "react-icons/lu"
import { ErrorC } from "../errs/ErrorC"
import { updateUser } from "@/lib/user"
import { plans } from "../../../../utils/constants"
import { UserRentingStatsOptions } from "@/lib/Queries/userQueries"
import { Fa500Px, FaShippingFast } from "react-icons/fa"
import { TbTruckReturn } from "react-icons/tb"
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { SiDatefns, SiDatev } from "react-icons/si"
import { MdDateRange } from "react-icons/md"

import { add, formatDate, formatDistanceToNow } from "date-fns"
import { USER } from "../../../../types"
import { IoHourglass } from "react-icons/io5"
export function BookRentingDialog({ book_id }: {
  book_id?: string,
}) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })

  const { data, isSuccess } = useQuery(
    BookDetailsOptions(book_id)
  )


  if (!book_id) return <div>sdlkjflkdsj</div>

  const { data: rentsStats } = useQuery(UserRentingStatsOptions({ userInfo: user.info }))

  const activeAdresse = useMemo(() => user.info?.addresses.list.find(e => e.id === user.info?.addresses.active_address), [user.info?.addresses.active_address, user.info?.addresses.list])
  const activePlan = useMemo(() => plans.find(e => e.payPal_plan_id === user.info?.subscription?.payPal_plan_id), [user.info?.subscription?.payPal_plan_id])
  const bookInHistory = useMemo(() => user.info?.rental_history.find(e => e.book_id === book_id), [book_id, user.info?.rental_history])

  if (!isSuccess) return <LoaderDiv loader={"bars"} />

  return (

    <div >
      {/* <LiaShippingFastSolid className={"size-14 mx-auto"} /> */}
      <>
        <div className={"flex items-center gap-2 justify-center"}>
          <LuBookKey />
          <small>borrow/return</small>
        </div>
        <div className={"flex flex-col gap-8 py-4"}>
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
                <span className='text-teint  underline underline-offset-2'>join list</span>
              </div>
            )}
          </div>




          <div className={""}>
            {
              bookInHistory?.status === "pending"
                ? <CancelBorrowRequest />
                : bookInHistory?.status === "reading"
                  ? <ReturnCopy activeAdresse={activeAdresse!} rent_id={bookInHistory._id} />
                  : bookInHistory?.status === "returned"
                    ? <BorrowBook
                      isCopyAvailable={data.book.isCopyAvailable}
                      activeAdresse={activeAdresse!}
                      book_id={book_id}
                      borrowAgain />
                    : <BorrowBook
                      isCopyAvailable={data.book.isCopyAvailable}
                      activeAdresse={activeAdresse!}
                      book_id={book_id} />
            }
          </div>

          {/* //todo return bk */}



          <div className={"flex items-center gap-2 justify-between border-t"}>
            <div className={"flex items-center gap-2 "}>
              <small>
                max concurrent
              </small>
              <span>:</span>
              {rentsStats && activePlan ? activePlan.max_concurrent_books - rentsStats.concurrentRentes : "0"}
            </div>
            <div className={"flex items-center gap-2 "}>
              <small>
                num books left
              </small>
              <span>:</span>
              {rentsStats && activePlan ? activePlan.max_books_per_month - rentsStats.rentsInPeriod : "0"}
            </div>
          </div>



        </div>
      </>
    </div>
  )


}


function PickUpDate({ date, setDate, type }: {
  date: Date | null
  setDate: React.Dispatch<React.SetStateAction<Date | null>>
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
          <div className={"flex gap-2 flex-wrap py-4 items-center"}>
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
                className={`text-background rounded pb-0   ${date?.toDateString() !== nextDate?.toDateString() && date?.toDateString() !== tomorrow.toDateString() ? 'bg-accent ' : "bg-accent-light"}`}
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
  const [date, setDate] = useState<Date | null>(null)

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
  return (
    <div>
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
              dropping adresse
            </small>
            <span>:</span>
            <AddUserAdresses />
          </div>
          {activeAdresse ? (
            <div className="px-5  flex flex-col justify-between items-stretch gap-2">
              <div className={"border-r border-b flex flex-col justify-between  gap-2  p-1 rounded-md relative"}>
                <div className={"p-2"}>
                  <div className="flex items-start flex-wrap  items- center gap-2 p-0.5">
                    <small>
                      street
                    </small>
                    <span>:</span>
                    <em className={"max-w-96"}>
                      {activeAdresse.street1}
                    </em>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 p-0.5">
                    <small>
                      unit
                    </small>
                    <span>:</span>
                    <em className={"max-w-96"}>
                      {activeAdresse.unit}
                    </em>
                  </div>
                </div>
                <div className={"self-end flex gap-4 items-center"}>
                  {user.info?.addresses.active_address === activeAdresse.id && (
                    <strong className={"text-accent "}>
                      default
                    </strong>
                  )}
                  <UpdateAddress id={activeAdresse.id} street1={activeAdresse.street1} unit={activeAdresse.unit} />
                  <DeleteAddress id={activeAdresse.id} />
                </div>
              </div>
            </div>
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


    </div>
  )
}

function CancelBorrowRequest() {
  //todo
  return (
    <div>
      <small>
        status
      </small>
      <small>:</small>
      <em>
        pending...
      </em>
    </div>
  )
}

function BorrowBook({ activeAdresse, borrowAgain, book_id, isCopyAvailable }: { isCopyAvailable: boolean, book_id: string, borrowAgain?: boolean, activeAdresse: USER["client"]["addresses"]["list"][number] }) {
  const { userState: [user, dispatch] } = useRouteContext({ from: "__root__" })
  const [date, setDate] = useState<Date | null>(null)

  const bookRentMutation = useMutation({
    mutationFn: bookRentFn,
    onSuccess(data, variables) {
      dispatch!(old => updateUser(old).rentalsHistory(data))

    },
    onError(error) {
      console.log("🚀 ~ onError ~ error:", error)

    },
  })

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
            dropping adresse
          </small>
          <span>:</span>
          <AddUserAdresses />
        </div>
        {activeAdresse ? (
          <div className="px-5  flex flex-col justify-between items-stretch gap-2">
            <div className={"border-r border-b flex flex-col justify-between  gap-2  p-1 rounded-md relative"}>
              <div className={"p-2"}>
                <div className="flex items-start flex-wrap  items- center gap-2 p-0.5">
                  <small>
                    street
                  </small>
                  <span>:</span>
                  <em className={"max-w-96"}>
                    {activeAdresse.street1}
                  </em>
                </div>
                <div className="flex flex-wrap items-center gap-2 p-0.5">
                  <small>
                    unit
                  </small>
                  <span>:</span>
                  <em className={"max-w-96"}>
                    {activeAdresse.unit}
                  </em>
                </div>
              </div>
              <div className={"self-end flex gap-4 items-center"}>
                {user.info?.addresses.active_address === activeAdresse.id && (
                  <strong className={"text-accent "}>
                    default
                  </strong>
                )}
                <UpdateAddress id={activeAdresse.id} street1={activeAdresse.street1} unit={activeAdresse.unit} />
                <DeleteAddress id={activeAdresse.id} />
              </div>
            </div>
          </div>
        ) : ""}

      </div>
      <div className={"my-4 py-4 self-center"}>
        {!isCopyAvailable ? (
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
        ) : <>
          {user.info?.subscription
            ? (
              <>
                {bookRentMutation.isPending ? (
                  <LoaderDiv loader={"dots"} accent />
                ) : (<>
                  {
                    bookRentMutation.isError ?
                      <ErrorC error={bookRentMutation.error} reset={bookRentMutation.reset} />
                      : <button
                        className={"mx-auto  flex gap-2 items-center px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary"}
                        onClick={() => {
                          bookRentMutation.mutate({ book_id, token: user.info!.token })
                        }}>
                        <FaShippingFast className={"size-5"} />
                        <strong className={" underline  capitalize"}>
                          {borrowAgain ? <>borrow this book again</> : <>borrow a copy</>}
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
                    sign up to borrow a copy now !
                  </strong>
                </Link>
              )}
        </>}
      </div>

    </div >
  )
}