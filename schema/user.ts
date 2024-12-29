import { z } from "zod";
import { InputRegex } from "../utils/utils";
import { verificationCode } from "../utils/constants";
import { subscriptionsStoredData } from "./subscription";

export const password = z.string().regex(InputRegex("password"), {
  message: "password"
})
const memberShipStatus = z.enum(["active", "inactive", "suspended", "pending"])
const trust_Level = z.enum(["pathfinder", "voyager", "pioneer"]).default("pathfinder")



export const userStoredDataSchema = z.object({
  _id: z.any(),
  email: z.string().email(),
  nickname: z.string().optional(),
  hashedPassword: password,
  userLang: z.string().optional(),
  readingLanguages: z.string().array().optional(),
  FavBooks: z.string().array().optional(),
  booksRead: z.string().array().optional(),
  phoneNum: z.string().optional(),
  booksReading: z.string().array().optional(),
  role: z.enum(["user", "admin"]).optional(),
  validation: z.object({
    isValid: z.boolean(),
    verificationCode: z.string().optional(),
    expirationDate: z.string().optional()
  }),
  subscription_id: z.any(),
  rental_history: z.array(z.any()).optional(),
  addresses: z.object({
    addresses_list: z.object({
      street1: z.string(), //"street adresses, company name",
      street2: z.string().optional(), //"apartment, suite , unit, building, floor ets",
      city: z.string(),
      region: z.string(),
      postal_code: z.string()
    })
    ,
    active_address_index: z.number(),
  }).optional(),
  preferred_genres_ids: z.string().array().optional(),
  profile_picture_url: z.string().optional(),
  trust_Level
})

export const userResults = userStoredDataSchema
  .merge(z.object({
    subscription: subscriptionsStoredData.omit({ cancel_time: true, create_time: true, }).optional(),
  }))
  .omit({ hashedPassword: true, validation: true, trust_Level: true })
export const userClientSchema = userResults.merge(z.object({
  token: z.string(),
}))

export const UpdateUserMutationSchema = userStoredDataSchema.pick(
  {
    nickname: true,
    subscription_id: true,
    email: true,
    hashedPassword: true,
    validation: true,
    profile_picture_url: true,
    userLang: true,
    phoneNum: true
  }).partial()
export const clientUpdateUserMutationSchema = UpdateUserMutationSchema.omit({
  email: true,
  hashedPassword: true,
  validation: true,
  subscription_id: true,

})

export const userMutationSchema = z.object({
  email: z.string().email({
    message: "email"
  }),
  password,
  userLang: z.string()
  // confirmPassword: password,
})
export const verifyUserMutationSchema = z.object({
  email: z.string().email({
    message: "email"
  }),
  verificationCode: z.string().length(verificationCode._length, {
    message: "verificationCode"
  })
})
export const UserResendEmailMutationSchema = z.object({
  email: z.string().email({
    message: "email"
  }),
})
export const UserSigninMutationSchema = z.object({
  email: z.string().email({
    message: "email"
  }),
  password
})
