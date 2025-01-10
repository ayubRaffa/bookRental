import { Link, useRouteContext } from "@tanstack/react-router"
import { useState } from "react"
import { FaCheckDouble } from "react-icons/fa"
import { LuXCircle } from "react-icons/lu"
import { MdOutlinePinDrop } from "react-icons/md"
import { BookRentingDialog } from "./dialogs/RentingDialog"

export const ReadNow = ({ _id, bookAvailable }: { bookAvailable: boolean, _id: string }) => {
  const user = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]!
    },
  })

  const [show, setShow] = useState(false)
  const status = !bookAvailable
    ? "unavailable"
    : user.info?.booksRead?.includes(_id)
      ? "wasRead"
      : user.info?.booksReading?.includes(_id)
        ? "reading"
        : "available"
  return (
    <>
      {status === "available" ? (
        <button onClick={() => {
          setShow(e => !e)
        }} >
          <div className='link hover:bg-primary hover:text-accent flex gap-2 items-center px-3 py-0.5 rounded-md bg-secondary text-background'>
            <MdOutlinePinDrop />
            <b className=' uppercase'>send to address</b>
          </div>
        </button>
      ) : status === "wasRead" ? (
        <div className='flex gap-2 items-center px-3 py-0.5 rounded-md hover:text-accent text-primary-foreground fill-teint'>
          <FaCheckDouble className='fill-teint' />
          <span className={"text-teint uppercase"}>finished</span>
          <span className='text-xs text-teint underline underline-offset-2'>read again?</span>
        </div>

      ) : status === "reading" ? (
        <div>reading</div>
      ) : status === "unavailable" && (
        <div className={"flex flex-col gap-2 justify-center items-center"}>
          <div className={"flex gap-2 items-center"}>
            <LuXCircle className='stroke-teint' />
            <span className={"text-teint"}>unavailable</span>
          </div>
          <span className='text-teint  underline underline-offset-2'>join list</span>
        </div>
      )}
      <BookRentingDialog book_id={_id} setShow={setShow} show={show} />
    </>
  )
}
