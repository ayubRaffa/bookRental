import { client, f } from "../hcClient"

export const RentStatusUpdate = ({ rent_id, operation }: { rent_id: string, operation: "returned" | "delivering" | "rejected" | "delivered" }) => {
  return f(() => client.api.auth.agent.rents[":rent_id"][":operation"].$post({
    param: { rent_id, operation }
  }
  ))
}