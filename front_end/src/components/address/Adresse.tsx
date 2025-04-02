import { t } from "i18next";
import { USER } from "../../../../@types/types";
import { DeleteAddress, UpdateAddress } from "../userAddress";
import UserAddressString from "./UserAddressString";

export function Address({ address, active_address_id }: { active_address_id?: string, address: USER["client"]["addresses"]["list"][number] }) {

  return (
    <div className="px-5  flex flex-col justify-between items-stretch gap-2">
      <div className={"border flex flex-col justify-between p-1 rounded-md relative"}>
        <div className={"p-2"}>
          {/* <div className="flex items-start flex-wrap  items- center gap-2 p-0.5"> */}
          {/*   <small>
              street
            </small>
            <span>:</span>
            <em className={"max-w-96"}>
              {adresse.street1}
            </em>
          </div>
          <div className="flex flex-wrap items-center gap-2 p-0.5">
            <small>
              unit
            </small>
            <span>:</span>
            <em className={"max-w-96"}>
              {adresse.unit}
            </em> */}

          <UserAddressString address={address} />
          {/* </div> */}
        </div>
        <div className={"self-end flex gap-4 items-center"}>
          {active_address_id === address.id ? (
            <strong className={"text-accent "}>
              {
              t("active")
              }
            </strong>
          ) : (
            <DeleteAddress id={address.id} />
          )}
          <UpdateAddress id={address.id} street1={address.street1} unit={address.unit} />
        </div>
      </div>
    </div>
  )
}