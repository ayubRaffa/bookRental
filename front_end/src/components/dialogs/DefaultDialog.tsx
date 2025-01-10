import { useMemo, useState } from "react"
import Dialog from "./Dialog"
import { PrivacyPolicy, termOfUse } from "@/utils/policis"

export const DefaultDialog = ({ name }: { name: "Terms of use" | "Privacy policy" }) => {
  const [Show, setShow] = useState(false)

  const children = useMemo(() => {
    switch (name) {
      case "Privacy policy":
        return PrivacyPolicy
      case "Terms of use":
        return termOfUse
      default:
        break;
    }
  }, [name])

  return (
    <>
      <button type={"button"} onClick={() => {
        setShow(true)
      }} className={"text-accent px-2"}>
        {name}
      </button>
      <Dialog show={Show} setShow={setShow}>
        <div>
          {children?.map((e, i) => (
            <p key={`DefaultDialog.children.${i}`}>
              {e}
            </p>
          ))}
        </div>
      </Dialog>
    </>
  )
}
