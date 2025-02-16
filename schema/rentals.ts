import { z } from "zod";

const status = z.enum(["pending", "delivering", "canceled", "reading", "returned", "returning"])

export const rentalsColl = z.object({
  _id: z.any(),
  reader_id: z.any(),
  bookInfo: z.object({
    book_id: z.any(),
    title: z.string(),
    imageUrl: z.string()
  }).optional(),
  copy_id: z.any(),
  rented_on: z.string().optional(),
  requested_on: z.string().optional(),
  canceled_on: z.string().optional(),
  cancelReason:z.string().optional(),
  returned_on: z.string().optional(),
  requestReturn_on: z.string().optional(),
  returnDate: z.string().optional(),
  // type: z.enum(["return", "swap"]),
  swapWith_id: z.any().optional(),
  droppingDate: z.string().optional(),
  status,
  // rentalDate: z.string(),
  deliveryNote: z.string(),
})

export const rentalsHistoryClient = rentalsColl.omit({
  deliveryNote: true,
  reader_id: true
})