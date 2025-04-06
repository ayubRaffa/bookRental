import Dialog from "@/components/dialogs/Dialog"
// import { t } from "i18next"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
// import { useTranslation } from "react-i18next"
import { BiLogOut } from "react-icons/bi"
import { FaShippingFast } from "react-icons/fa"
import { RiInfinityLine } from "react-icons/ri"

export function Features({ opacity = '100%', extended }: { extended?: boolean, opacity?: string }) {
  const { t } = useTranslation(["consts"])
  const [Feature, setFeature] = useState<{ Icon: string, feature: string, desc: string } | null>(
    null,
  )
  const [OpenD, setOpenD] = useState(false)
  useEffect(() => {
    if (Feature) setOpenD((e) => !e)
  }, [Feature])

  const f = t("consts:highlightFeatures", { returnObjects: true })

  return (
    <section
      className={` pb-16 flex justify-center gap-3 mx-auto ${extended ? "flex-wrap md:flex-nowrap" : ""}`}>
      {typeof f === "object" && f?.map((e, i) => (
        <div
          className={` flex flex-col ${i === 9 ? "activeFilter2 " : "border-border [&>.name]:text-accent"} border-b rounded-md  shadow-sm p-3`}
        >
          <button
            style={{ opacity }}
            onClick={() => setFeature({ ...e })}
            key={`features_${e.feature}`}
          >
            <div className={"flex gap-3 items-center justify-start"}>
              {e.Icon == "FaShippingFast"
                ? <FaShippingFast className={"fill-accent size-5 shrink-0"} />
                : e.Icon === "RiInfinityLine"
                  ? <RiInfinityLine className={"fill-accent size-5 shrink-0"} />
                  : <BiLogOut className={"fill-accent size-5 shrink-0"} />}
              <strong className="name text-start">{e.feature}</strong>
            </div>
            <small className="opacity-75 hidden font-thin whitespace-pre-wrap">
              {e.desc}
            </small>
            <div className={"text-start"}>
              {extended
                ? <span className={"text-sm"}>
                  {e.desc.substring(0, 75)}
                </span>
                : <></>}
            </div>
          </button>
        </div>
      ))}

      {Feature ? (
        <Dialog show={OpenD} setShow={setOpenD}>
          <div>
            <div className={"flex gap-2 items-center text-accent"}>
              {Feature.Icon == "FaShippingFast"
                ? <FaShippingFast className={"inline"} />
                : Feature.Icon === "RiInfinityLine"
                  ? <RiInfinityLine className={"inline"} />
                  : <BiLogOut className={"inline"} />}
              <strong>{Feature.feature}</strong>
            </div>
            <p className={"py-2"}>{Feature?.desc}</p>
          </div>
        </Dialog>
      ) : (
        <></>
      )}
    </section>
  )
}