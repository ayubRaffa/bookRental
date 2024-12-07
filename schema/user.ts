import { z } from "zod";
import { InputRegex } from "../utils/regex";

export const password = z.string().regex(InputRegex("password"))

// interface userInfo {
//   email: string
//   token: string | null
//   userLang?: string
//   FavBooks?: string[],
//   limits?: {
//     ordersLeft: number
//     maxOrders: number
//   }
// }
export const userStoredDataSchema = z.object({
  email: z.string().email(),
  hashedPassword: password,
  // confirmPassword: password,
  userLang: z.string().optional(),
  FavBooks: z.string().array().optional(),
  role: z.enum(["user", "admin"]),
  validation: z.object({
    isValid: z.boolean(),
    verificationCode: z.string().optional(),
    expirationDate: z.string().optional()
  })
})


export const userMutationSchema = z.object({
  email: z.string().email(),
  password,
  userLang: z.string()
  // confirmPassword: password,
})
export const verifyUserMutationSchema = z.object({
  email: z.string().email(),
  verificationCode: z.string()
})
export const UserSigninMutationSchema = z.object({
  email: z.string().email(),
  password
})