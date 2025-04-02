import { MdPendingActions } from "react-icons/md";
import { TbTruckDelivery, TbTruckReturn } from "react-icons/tb";
import { z } from "zod";
import { primaryGenres, sortBy } from "../../../schema/queries";

export const rentStatus = [
  {
    status: "returning",
    markAs: "mark as returned",
    operation: "returned",
    title: "return requests",
    icon: <TbTruckReturn />,
  },
  {
    status: "delivering",
    markAs: "mark as delivered",
    operation: "delivered",
    title: "now delivering books",
    icon: <TbTruckDelivery />
  },
  {
    status: "pending",
    markAs: "mark delivering",
    operation: "delivering",
    title: "pending books",
    icon: <MdPendingActions />
  }
] as const





const Switch = {
  title: "exchange-at-delivery",
  order: "exchange"//
}