import { useState } from "react"
import { format } from "date-fns"
import { FaAward, FaMedal, FaTrophy } from "react-icons/fa"
import { WORK } from "../../../@types/types"
import { LANGUAGES } from "../../../utils/constants"
import { useTranslation } from "react-i18next"



export function Awards({ awards }: { awards: WORK["storedData"]["awardsWon"] }) {
const {i18n:{language}} = useTranslation()
  const [Sh, setSh] = useState(false)
  const sortedAwards = awards.sort((a, b) => {
    return b.awardedAt - a.awardedAt
  })

  return (
    <div className="flex lg:flex-col items-stretch lg:items-center gap-x-12 gap-y-4 flex-wrap lg:flex-none px-2 ">
      {sortedAwards.map((e, i) => {
        if (!Sh && i > 4) return (<></>); else return (
          <div
            key={`details.work.awardsWon_${e.name}`}
            className="py-1 flex-col flex justify-between gap-2 border-b border-border px-2 rounded-md"
          >
            <small className="text-xs">
              {e.awardedAt
                ? format(
                  new Date(e.awardedAt),
                  'yyyy',
                  { locale: LANGUAGES.find((e) => e.code === language)?.locale },
                )
                : '__'}
            </small>
            <div className="flex gap-1">
              <span>{e.category}</span>
              <small className="text-xs">({e.name})</small>
            </div>
            <div className="flex gap-1 text-teint">
              {e.designation === 'NOMINEE' ? (
                <FaAward className="fill-teint-light" />
              ) : e.designation === 'WINNER' ? (
                <FaTrophy className="fill-teint-light" />
              ) : (
                <FaMedal className="fill-teint-light" />
              )}
              <span>{e.designation}</span>
            </div>
          </div>
        )
      })}
      <button className={` underline ${awards.length < 4 ? 'hidden' : ''}`} onClick={() => {
        setSh(e => !e)
      }}>
        <small>
          {Sh ? '...show less' : 'show more...'}
        </small>
      </button>
    </div>
  )
}