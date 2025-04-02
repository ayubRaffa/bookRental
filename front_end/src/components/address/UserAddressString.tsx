import { useRouteContext } from "@tanstack/react-router"
import { USER } from "../../../../@types/types"
import { useMemo } from "react"
import { t } from "i18next"

const UserAddressString = ({ address, className = "" }: { className?: string, address?: USER["client"]["addresses"]["list"][number] }) => {
  const info = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[0].info
    },
  })
  const a = useMemo(() => address || info?.addresses.list.find((e) => e.id === info?.addresses.active_address), [info, address])
  if (!a) return <>{
    t("rentals:noAddress")
  }</>
  
  return (
    <div className={`${className} flex gap-2 flex-wrap`}>
      <small> {a.unit},</small>
      <small>{a.street1},</small>
      <small>  {a.street2 && `${a.street2},`}</small>
      {/* <small>{a.state},</small> */}
      <small> {a.city}</small>
    </div>
  )
}

export default UserAddressString