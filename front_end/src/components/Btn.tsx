import { Link, useRouteContext } from "@tanstack/react-router"
import { FaCheckDouble } from "react-icons/fa"
import { LuXCircle } from "react-icons/lu"
import { MdOutlinePinDrop } from "react-icons/md"

export const Btn = ({ text, icon, onClick }: { text: string, icon: JSX.Element, onClick: React.MouseEventHandler<HTMLButtonElement> | undefined }) => {
  return (
    <button onClick={onClick} className='flex gap-2 items-center px-3 py-0.5 rounded-md bg-secondary text-background'>
      {icon}
      {/* <small>unread yet</small> */}
      <b className=' uppercase'>{text}</b>
    </button>
  )
}
export const ReadNow = ({ _id, bookAvailable }: { bookAvailable: boolean, _id: string }) => {
  const { bookRead_ids, bookReading_id } = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]!
    },
  })
  const status = !bookAvailable
    ? "unavailable"
    : bookRead_ids.includes(_id)
      ? "wasRead"
      : bookReading_id === _id
        ? "reading"
        : "available"
  return (
    <Link to={"."} params={{ _id }} >
      {status === "available" ? (
        <div className='link hover:bg-primary hover:text-accent flex gap-2 items-center px-3 py-0.5 rounded-md bg-secondary text-background'>
          <MdOutlinePinDrop />
          <b className=' uppercase'>send to address</b>
        </div>
      ) : status === "wasRead" ? (
        <div className='flex gap-2 items-center px-3 py-0.5 rounded-md hover:text-accent text-primary-foreground fill-teint'>
          <FaCheckDouble className='fill-teint' />
          <span className={"text-teint uppercase"}>finished</span>
          <span className='text-xs text-teint underline underline-offset-2'>read again?</span>
        </div>

      ) : status === "reading" ? (
        <div>reading</div>
      ) : status === "unavailable" && (
        <div className={"flex gap-2"}>
          <LuXCircle className='stroke-teint' />
          <span className={"text-xs text-teint"}>unavailable</span>
          <span className='text-teint  underline underline-offset-2'>join list</span>
        </div>
      )}
    </Link>
  )
}
