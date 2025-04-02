import { BookRents } from "@/components/dialogs/RentingDialog"
import { RefreshRentHistory } from "@/components/RefreshBtn"
// import RefreshRentHistory from "@/components/RefreshBtn"
import { Link } from "@tanstack/react-router"
import { t } from "i18next"
import { useState } from "react"
import { Trans } from "react-i18next"
import { BsBookmarks } from "react-icons/bs"
import { GiBookshelf } from "react-icons/gi"
import { GrTransaction } from "react-icons/gr"
import { TfiAngleDoubleDown, TfiClose } from "react-icons/tfi"

export function BorrowDialog({ setActive, book_id, className }:
  {
    // swapWith_id?: string
    className?: string
    setActive?: React.Dispatch<React.SetStateAction<boolean>>
    book_id?: string
  }
) {

  const [, reRender] = useState(false)

  return (
    <>
      <div className={`${className} h-[90vh]  da rk text-foreground relative  bg-background mx-auto  flex flex-col justify-stretch`}>
        <div className={"lg:px-0 px-8 z-20 flex flex-col gap-2 justify-between items-stretch grow"}>
          <div className="flex justify-between py-4">
            <button
              onClick={() => {
                if (setActive)
                  setActive(e => !e)
              }}
              className=" flex gap-3 items-center">
              <TfiClose className="size-6" />
              <span><Trans i18nKey="close">close</Trans></span>
            </button>
            {/* //* logo */}
            <div className="">
              logo
            </div>
            <RefreshRentHistory reRender={reRender} />
          </div>
          <div className="border-b-2 lg:hidden" />
          {/* //todo */}
          <div className={"flex items-center gap-2 "}>
            <nav className="flex items-end flex-wrap  gap-x-4 py-4 [&>a]:capitalize "
            >
              <Link
                to="/user/rentals"
                inactiveProps={{ className: "opacity-75" }}
                className={"flex gap-4 items-center px-1"}
                activeProps={{ className: "bg-primary rounded " }}
              >
                <strong>
                  {
                    t("aside.rentals")
                  }
                </strong>
                <GrTransaction className={"size-5 text-accent"} />
              </Link>
              <Link
                to="/user/bookmarks"
                inactiveProps={{ className: "opacity-75" }}
                className={"flex gap-4 items-center px-1"}
                activeProps={{ className: "bg-primary rounded " }}
              >
                <strong>
                  {
                    t("aside.bookmarks")
                  }
                </strong>
                <BsBookmarks className={"size-5 text-accent"} />
              </Link>
            </nav>
          </div>

          {
            book_id && <BookRents book_id={book_id} />
          }

        </div>
        <button
          type="button"
          onClick={() => {
            if (setActive)
              setActive(e => !e)
          }}
          className="lg:hidden w-full bottom-0 flex  justify-center  opacity-50 py-3 bg-teint"
        >
          <TfiAngleDoubleDown className="size-7 fill-background" />
        </button>
      </div >
    </>

  )
}