import { Link } from "@tanstack/react-router"
import { BiHome } from "react-icons/bi"
import { RxReset } from "react-icons/rx"

const NotFoundC = () => {
  return (
    <div className={"flex gap-2 items-stretch py-8 mx-auto"}>
      <em className={"err text-xl"}>
        404
      </em>
      <div className="border-l bg-destructive"></div>
      <div className={"flex flex-col gap-2 items-stretch "}>
        <strong className={"err text-xl"}>
          this page page does not exist
        </strong>
        <div className={"flex gap-2 justify-between items-center"}>
          <div className={"flex gap-2 items-center"}>
            <RxReset />
            <Link to=".." className={"underline"}>
              <span>go back</span>
            </Link>
          </div>
          <div className={"flex gap-2 items-center"}>
            <BiHome />
            <Link to="/" className={" underline"}>
              <span>Start Over</span>
            </Link>
          </div>
        </div>
      </div>
    </div >
  )
}

export default NotFoundC