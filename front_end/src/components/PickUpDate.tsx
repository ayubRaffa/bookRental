
import { add, formatDistanceToNow } from "date-fns";
import { useState } from "react";
import DatePicker from "react-datepicker";
import Dialog from "./dialogs/Dialog";
import { MdDateRange } from "react-icons/md";
import { LANGUAGES } from "../../../utils/constants";
import { Trans, useTranslation } from "react-i18next";
import { t } from "i18next";

export function PickUpDate({ date, setDate, type }: {
  date: Date | null
  setDate: React.Dispatch<React.SetStateAction<Date>>
  type: "return" | "borrow"
}) {
  const { i18n: { language } } = useTranslation(["rentals"])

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
            {formatDistanceToNow(date, {
              addSuffix: true,
              locale: LANGUAGES.find((e) => (e.code === language))?.locale,
            })}
          </span>
          < button className={"underline"} onClick={() => {
            setShow(true)
          }}>
            <em>
              {
                t("change")
              }
            </em>
          </button >
        </>
      ) : <>
        < button className={"underline"} onClick={() => {
          setShow(true)
        }}>
          <em>
            {type === "return"
              ? t("rentals:srd")
              : t("rentals:sdd")}
          </em>
        </button >
      </>
      }
      <Dialog show={show} setShow={setShow}>
        <div>
          <span>
            {type === "return"
              ? t("rentals:cwypReturn")
              : t("rentals:cwyptReceive")}
          </span>
          <div className={"flex gap-4 flex-wrap py-4 items-center"}>
            <small>
              {type === "return"
                ? t("rentals:returnBook")
                : t("rentals:deliverBook")}

            </small>
            <button className={`text-background rounded px-2 ${date?.toDateString() === tomorrow.toDateString() ? 'bg-accent ' : "bg-accent-light"}`} onClick={() => {
              setDate(tomorrow)
            }}>
              {
                t("rentals:tomorrow")
              }
            </button>
            <small>
              or
            </small>
            <button className={`text-background rounded px-2 ${date?.toDateString() === nextDate?.toDateString() ? 'bg-accent ' : "bg-accent-light"}`} onClick={() => {
              setDate(nextDate)
            }}>
              {
                t("rentals:tnd")
              }
            </button>
            <small>
              {
                t("rentals:osapd")
              }
            </small>
            <label htmlFor="datePicker" className={"flex gap-2 items-center "}>
              <DatePicker
                className={`text-background rounded pb-0   ${date && date?.toDateString() !== nextDate?.toDateString() && date?.toDateString() !== tomorrow.toDateString() ? 'bg-accent ' : "bg-accent-light"}`}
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