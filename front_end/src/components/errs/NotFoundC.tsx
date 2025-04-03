import { Link } from "@tanstack/react-router"
import { t } from "i18next"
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
          {
            t('error.RouteError')
          }
        </strong>
        <div className={"flex gap-2 justify-between items-center"}>
          <div className={"flex gap-2 items-center"}>
            <RxReset />
            <Link to=".." className={"underline"}>
              <span>
                {
                  t('back')
                }
              </span>
            </Link>
          </div>
          <div className={"flex gap-2 items-center"}>
            <BiHome />
            <Link to="/" className={" underline"}>
              <span>
                {
                  t('error.startOver')
                }
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div >
  )
}

export default NotFoundC