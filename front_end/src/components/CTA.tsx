import { Link, useRouteContext } from "@tanstack/react-router"
import { useMemo, useState } from "react"
import { FaCheckDouble } from "react-icons/fa"
import { LuBookOpenCheck, LuCheckCircle, LuXCircle } from "react-icons/lu"
import { MdOutlinePendingActions, MdOutlinePinDrop } from "react-icons/md"
import { BookRentingDialog } from "./dialogs/RentingDialog"
import { TbTruckReturn } from "react-icons/tb"
import { PiBookOpenText } from "react-icons/pi"
import { RightAside } from "@/ui/Aside"
import { CiAlignRight } from "react-icons/ci"

export const ReadNow = ({ _id, bookAvailable }: { bookAvailable: boolean, _id: string }) => {
  const user = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]
    },
  })



  const [show, setShow] = useState(false)

  const status = useMemo(() => user.info?.rental_history.find((e) => e._id === _id), [_id, user.info?.rental_history])?.status


  // if (!bookAvailable) return (
  //   <div className={"flex flex-col gap-2 justify-center items-center"}>
  //     <div className={"flex gap-2 items-center"}>
  //       <LuXCircle className='stroke-teint' />
  //       <span className={"text-teint"}>unavailable</span>
  //     </div>
  //     <span className='text-teint  underline underline-offset-2'>join list</span>
  //   </div>
  // )

  return (
    <>
      {!bookAvailable ? (
        <div className={"flex flex-col gap-2 justify-center items-center"}>
          <div className={"flex gap-2 items-center"}>
            <LuXCircle className='stroke-teint' />
            <span className={"text-teint"}>unavailable</span>
          </div>
          {/* <span className='text-teint  underline underline-offset-2'>join list</span> */}
        </div>
      ) : status === "pending" ? (
        <button onClick={() => {
          setShow(e => !e)
        }} >
          <div className='link bg-primary text-teint flex gap-2 items-center px-3 py-0.5 rounded-md '>
            <MdOutlinePendingActions />
            <h4 className=' uppercase'>pending...</h4>
          </div>
        </button>
      ) : status === "returned" ? (
        <div className='link bg-primary text-teint flex gap-2 items-center px-3 py-0.5 rounded-md'>
          <LuBookOpenCheck className='fill-teint' />
          <span className={"text-teint uppercase"}>finished</span>
          <button type="button" onClick={() => {
            setShow(true)
          }}>
            <span className='text-xs text-teint underline underline-offset-2'>read again?</span>
          </button>
        </div>

      ) : status === "reading" ? (
        <div className='link bg-primary text-teint flex gap-2 items-center px-3 py-0.5 rounded-md'>
          <TbTruckReturn className='fill-teint' />
          {/* <span className={"text-teint uppercase"}>finished</span> */}
          <span className='text-xs text-teint underline underline-offset-2'>return book</span>
        </div>
      ) : <>

        <button
          className='border2 flex flex-col  gap-x-2 items-center px-4 py-0.5 rounded-md '
          type={"button"} onClick={() => {
            setShow(true)
          }} >
          <div className={"flex "}>
            <strong className="text-accent-light underline capitalize">available</strong>
            <LuCheckCircle className="text-accent  size-5" />
          </div>
          {/* <PiBookOpenText className={"size-6"} /> */}
          <small className=''>borrow a copy</small>
        </button>


      </>}

      <RightAside book_id={_id} active={show} setActive={setShow} />
    </>
  )
}
