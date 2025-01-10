import { z } from "zod";
import rentals from "../server/routes/rentals";

const status = z.enum(["pending", "canceled", "reading", "returned"])

export const rentalsColl = z.object({
  _id: z.any(),
  reader_id: z.any(),
  book_id: z.any(),
  copy_id: z.any(),
  rented_on: z.string(),
  requested_on: z.string(),
  canceled_on: z.string(),
  returned_on: z.string(),
  status,
  subscription_period: z.string()
})

export const rentalsHistoryClient = rentalsColl.pick({
  _id: true,
  status: true,
  book_id: true,
  copy_id: true,
})