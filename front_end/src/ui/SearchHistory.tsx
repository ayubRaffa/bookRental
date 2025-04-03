import { useQueryClient } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import { MdOutlineDeleteSweep } from "react-icons/md"
import { BOOK } from "../../../@types/types"
import { baseUrls } from "../../../utils/constants"
import { t } from "i18next"

export function SearchHistory() {
  const queryClient = useQueryClient()
  const history = queryClient.getQueriesData<BOOK["fullDetails"]>({ queryKey: ["book"] })
  const [, setReRender] = useState(false)

  if (!history.length) return <></>

  return (
    <div>
      <div className={"flex gap-2 justify-between"}>
        <small>
          {
            t("aside.history")
          }
        </small>
        <button
          className={'flex items-center gap-2 opacity-50 hover:opacity-100 '}
          onClick={() => {
            queryClient.removeQueries({ queryKey: ['book'], exact: false, type: 'inactive' })
            setReRender((e) => !e)
          }}
        >
          <small>
            {
              t("clearAll")
            }
          </small>
          <MdOutlineDeleteSweep className="" />
        </button>
      </div>
      <div className="shadow-sm shadow-slate-500 lg:shadow-none   rounded-xl my-2 max-h-[35vh] no-scrollBar overflow-y-scroll overflow-x-scroll">
        {history.reverse().map((book) => (
          <Link
            key={`history.${book[0][1]}`}
            to={"/book/$book_id"}
            params={{ book_id: book[0][1] as string }}
            className="w-full overflow-hidden [&>div]:hover:opacity-100"
          >
            <div
              style={{ backgroundImage: `url(${baseUrls.imageUrl + book[1]?.book.details.imageUrl})` }}
              className="relative h-20 opacity-60 w-full bg-no-repeat bg-cover bg-origin-border bg-[50%_50%] flex justify-center items-center overflow-hidden
                    [&>.invisible]:hover:visible"
              onMouseEnter={(e) => { e.currentTarget.style.backgroundPositionY = '50%' }}
              onMouseMove={(e) => {
                /* //! */// @ts-expect-error stuff
                const a = parseInt(e.currentTarget?.style?.backgroundPositionY?.match(/\d+/)[0], 10) + e.movementX
                e.currentTarget.style.backgroundPositionY = a > 100 ? '100%' : `${Math.abs(a) || 1}%`
              }}
            >
              <div className="justify-between absolute z-10 inset-y-0 flex right-0 [&>*]:hover:scale-110 mix-blend-difference">
                {/* // * clear */}
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    queryClient.removeQueries({ queryKey: book[0], exact: true, type: 'inactive' })
                    setReRender((r) => !r)
                  }}
                  className={"py-2 px-4 "}
                >
                  <MdOutlineDeleteSweep className="fill-white size-5" />
                </button>
              </div>
              <strong className={`text-white mix-blend-difference`}>{/*    ${id === book[0][1] ? 'visible' : 'invisible'} */}
                {book[1]?.book.details.title.substring(0, 10)}
              </strong>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}