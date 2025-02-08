import { z } from "zod";
import { InputRegex } from "../utils/utils";
import { verificationCode } from "../utils/constants";
import { subscriptionsStoredData } from "./subscription";
import { rentalsHistoryClient } from "./rentals";
import { waitListClientSchema } from "./dataStored";

export const password = z.string().regex(InputRegex("password"), {
  message: "password"
})
const memberShipStatus = z.enum(["active", "inactive", "suspended", "pending"])
const trust_Level = z.enum(["pathfinder", "voyager", "pioneer"]).default("pathfinder")
const readerStatus = z.enum(["read", "reading", "waiting"])


export const userStoredDataSchema = z.object({
  _id: z.any(),
  email: z.string().email(),
  nickname: z.string().optional(),
  hashedPassword: password,
  userLang: z.string().optional(),
  readingLanguages: z.string().array().optional(),
  FavBooks: z.string().array().optional(),
  phoneNum: z.string().optional(),
  role: z.enum(["user", "admin"]).optional(),
  validation: z.object({
    isValid: z.boolean(),
    verificationCode: z.string().optional(),
    expirationDate: z.string().optional()
  }),
  // subscription_id: z.any(),
  rental_history: rentalsHistoryClient.array(),
  addresses: z.object({
    list: z.object({
      // compound_code: z.string().optional(),
      // formatted_address: z.string().optional(),
      id: z.string(),
      street1: z.string().min(5).max(200), //"street adresses, company name",
      street2: z.string().optional().nullable(), //"apartment, suite , unit, building, floor ets",
      city: z.string(),
      state: z.string(),
      unit: z.string().min(5).max(200),
    }).array(),
    active_address: z.string().optional(),
  }),
  preferred_genres_ids: z.string().array().optional(),
  profile_picture_url: z.string().optional(),
  bookMarks: z.string().array().optional(),
  trust_Level,
})
export const clientGeolocation = z.object({
  accuracy: z.number(),
  latitude: z.number(),
  longitude: z.number(),
})
// export const userClientAdresses = userStoredDataSchema.shape.addresses.shape.list.element
//   .omit({ city: true, compound_code: true, formatted_address: true })
//   .merge(clientGeolocation)
// .merge(z.object({active:z.}))


export const userResults = userStoredDataSchema
  .merge(z.object({
    subscription: subscriptionsStoredData.omit({ cancel_time: true, create_time: true, }).optional(),
  }))
  .merge(z.object({ waitList: waitListClientSchema.array().optional() }))
  .omit({ hashedPassword: true, validation: true, trust_Level: true })
export const userClientSchema = userResults.merge(z.object({
  token: z.string(),
  rentingStats: z.object({
    concurrentRentes: z.number(),
    rentsInPeriod: z.number()
  }).optional()
}))

export const UpdateUserMutationSchema = userStoredDataSchema.pick(
  {
    nickname: true,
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


