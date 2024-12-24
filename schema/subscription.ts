import { z } from "zod";

export const subscriptionsStoredData = z.object({
  _id: z.any(),
  user_id: z.any(),
  payPal_subscription_id: z.string(),
  plan_id: z.string().optional(),
  status: z.enum(["APPROVAL_PENDING", "APPROVED", "ACTIVE", "SUSPENDED", "CANCELLED", "EXPIRED"]),
  create_time: z.string().optional(),
  start_time: z.string().nullable(),
  next_billing_time: z.string().nullable(),
  cancel_time: z.string().optional()
})
export const subscriptionsResults = z.object({
  _id: z.any(),
  payPal_subscription_id: z.string(),
  plan_id: z.string().optional(),
  status:subscriptionsStoredData.shape.status,
  start_time: z.string().nullable(),
  next_billing_time: z.string().nullable(),
})


