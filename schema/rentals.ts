import { z } from "zod";
import rentals from "../server/routes/rentals";

const status = z.enum(["pending", "delivering", "canceled", "reading", "returned", "returning"])

export const rentalsColl = z.object({
  _id: z.any(),
  reader_id: z.any(),
  book_id: z.any(),
  copy_id: z.any(),
  rented_on: z.string().optional(),
  requested_on: z.string().optional(),
  canceled_on: z.string().optional(),
  returned_on: z.string().optional(),
  requestReturn_on: z.string().optional(),
  returnDate: z.string().optional(),
  droppingDate: z.string().optional(),
  status,
  subscription_period: z.string(),
  deliveryNote: z.string()
})

export const rentalsHistoryClient = rentalsColl.pick({
  _id: true,
  status: true,
  book_id: true,
  droppingDate: true,
  returnDate: true,
  copy_id: true,
})