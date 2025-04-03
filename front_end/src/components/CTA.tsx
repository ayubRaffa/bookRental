import BorrowDialogContainer from "@/ui/BorrowDialogContainer"
import { useRouteContext } from "@tanstack/react-router"
import { t } from "i18next"
import { useMemo, useState } from "react"
import { LuBookOpenCheck, LuCheckCircle, LuXCircle } from "react-icons/lu"
import { MdOutlinePendingActions, } from "react-icons/md"

import { TbTruckReturn } from "react-icons/tb"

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
            <span className={"text-teint"}>
              {
                t('translation:articles.unavailable')
              }
            </span>
          </div>
          {/* <span className='text-teint  underline underline-offset-2'>join list</span> */}
        </div>
      ) : status === "pending" ? (
        <button onClick={() => {
          setShow(e => !e)
        }} >
          <div className="link bg-primary text-teint flex gap-2 items-center px-3 py-0.5 rounded-md ">
            <MdOutlinePendingActions />
            <h4 className=' uppercase'>
              {
                t('RentalStatus.pending')
              }</h4>
          </div>
        </button>
      ) : status === "returned" ? (
        <div className="link bg-primary text-teint flex gap-2 items-center px-3 py-0.5 rounded-md">
          <LuBookOpenCheck className='fill-teint' />
          <span className={"text-teint uppercase"}>
            {
              t('RentalStatus.returned')
            }
          </span>
          <button type="button" onClick={() => {
            setShow(true)
          }}>
            <span className="text-xs text-teint underline underline-offset-2">
              {
                t('rentals:readAgain')
              }
            </span>
          </button>
        </div>

      ) : status === "reading" ? (
        <div className="link bg-primary text-teint flex gap-2 items-center px-3 py-0.5 rounded-md">
          <TbTruckReturn className='fill-teint' />
          {/* <span className={"text-teint uppercase"}>finished</span> */}
          <span className="text-xs text-teint underline underline-offset-2">
            {
              t('rentals:returnBook')
            }
          </span>
        </div>
      ) : <>

        <button
          className="border2 flex flex-col  gap-x-2 items-center px-4 py-0.5 rounded-md "
          type={"button"} onClick={() => {
            setShow(true)
          }} >
          <div className={"flex "}>
            <strong className="text-accent-light underline capitalize">
              {
                t('translation:articles.available')
              }
            </strong>
            <LuCheckCircle className="text-accent  size-5" />
          </div>
          {/* <PiBookOpenText className={"size-6"} /> */}
          <small className=''>
            {
            t('rentals:borrowCopy')
            }
          </small>
        </button>


      </>}

      <BorrowDialogContainer book_id={_id} active={show} setActive={setShow} />
    </>
  )
}
