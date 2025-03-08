import { z } from "zod";

export const subscriptionsStoredData = z.object({
  _id: z.any(),
  user_id: z.any(),
  payPal_subscription_id: z.string(),
  payPal_plan_id: z.string(),
  status: z.enum(["APPROVAL_PENDING", "APPROVED", "ACTIVE", "SUSPENDED", "CANCELLED", "EXPIRED"]),
  create_time: z.string(),
  start_date: z.string(),
  expiration_date: z.string(),
  next_billing_time: z.string().nullable(),
  cancel_time: z.string().optional(),
  suspension_date: z.string().optional(),
  activation_date: z.string().optional(),
  update_time: z.string().optional()
})


export const subscriptionsResults = subscriptionsStoredData.omit({
  cancel_time: true,
  create_time: true,
  // user_id: true
})


