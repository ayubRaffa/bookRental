import { FaShippingFast } from "react-icons/fa"
import { BorrowDialog } from "./BorrowDialog"
import { memo } from "react"
import { Trans, useTranslation } from "react-i18next"
import { t } from "i18next"

function BorrowDialogContainer({ active, setActive, book_id, btn = true }: {
  active?: boolean,
  setActive: React.Dispatch<React.SetStateAction<boolean>>,
  book_id?: string
  btn?: boolean
  // swapWith_id?: string
}) {

  useTranslation(["rentals"])

  return (
    <div className={"[&>.lg]:hidden lg:[&>.lg]:block [&>.sm]:block lg:[&>.sm]:hidden"}>

      <div className={`${active ? "shadow-right" : "translate-x-full"} lg flex fixed bottom-0  top-0 right-0 min-w-32  no-scrollBar  rounded-b-lg overflow-hidden z-[150] `}>
        <BorrowDialog
          className={"px-2 h-full shadow-top border min-w-72 max-w-md"}
          // swapWith_id={swapWith_id}
          setActive={setActive}
          book_id={book_id} />
      </div>

      <div
        style={{ top: active ? "0%" : "100%" }}
        className="sm lg:hidden fixed right-0 left-0 bottom-0 no-scrollBar  overflow-hidden z-[150]  "
      >
        <div className={"h-[10vh] backdrop-blur-sm "} />
        <BorrowDialog
          className={" rounded-b-lg shadow-top border rounded-3xl"}
          // swapWith_id={swapWith_id}
          setActive={setActive}
          book_id={book_id} />
      </div>


      {btn && <button type={"button"} onClick={() => {
        setActive(true)
      }} className={"flex gap-2 items-center fixed z-[140] bottom-5 right-5 rounded-full bg-primary p-3 border border-white"}>
        <h3 className={"text-teint capitalize"}>
          {
            t("rentals:borrowCopy")
          }
        </h3>
        <FaShippingFast className={"size-8 fill-teint"} />
      </button>}
    </div>


  )
}

export default BorrowDialogContainer