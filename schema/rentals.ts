import { z } from "zod";
import { userClientSchema } from "./user";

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
  delivered_on: z.string().optional(),
  requested_on: z.string().optional(),
  canceled_on: z.string().optional(),
  cancelReason: z.string().optional(),
  returned_on: z.string().optional(),
  returnDate: z.string().optional(),
  swapWith_id: z.any().optional(),
  dropping_Date_requested: z.string().optional(),
  request_Return_on: z.string().optional(),
  status,
  deliveryNote: z.string(),
})

export const rentalsHistoryClient = rentalsColl.omit({
  deliveryNote: true,
  reader_id: true
})
export const UserRental_agent = rentalsColl.merge(z.object({
  user: z.object({
    _id: z.any(),
    addresses: userClientSchema.shape.addresses,
    email: z.string(),
    phoneNum: z.string(),
  })
}))