import { USER } from "../../../types";
import { DeleteAddress, UpdateAddress } from "./userAddress";

export function Adresse({ adresse, active_address_id }: { active_address_id?: string, adresse: USER["client"]["addresses"]["list"][number] }) {
  return (
    <div className="px-5  flex flex-col justify-between items-stretch gap-2">
      <div className={"border flex flex-col justify-between p-1 rounded-md relative"}>
        <div className={"p-2"}>
          <div className="flex items-start flex-wrap  items- center gap-2 p-0.5">
            <small>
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
            </em>
          </div>
        </div>
        <div className={"self-end flex gap-4 items-center"}>
          {active_address_id === adresse.id ? (
            <strong className={"text-accent "}>
              active
            </strong>
          ) : (
            <DeleteAddress id={adresse.id} />
          )}
          <UpdateAddress id={adresse.id} street1={adresse.street1} unit={adresse.unit} />
        </div>
      </div>
    </div>
  )
}