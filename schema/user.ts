import { z } from "zod";
import { InputRegex } from "../utils/utils";
import { verification_code } from "../utils/constants";
import { subscriptionsStoredData } from "./subscription";
// import { rentalsHistoryClient } from "./rentals";
import { waitListClientSchema } from "./dataStored";
import { rentalsColl } from "./rentals";

export const password = z.string().regex(InputRegex("password"), {
  message: "user:weakPassWord"
})

export const email = z.string().email({
  message: "user:emailNotValid"
})
const memberShipStatus = z.enum(["active", "inactive", "suspended", "pending"])
const trust_Level = z.enum(["pathfinder", "voyager", "pioneer"]).default("pathfinder")
const readerStatus = z.enum(["read", "reading", "waiting"])


export const userStoredDataSchema = z.object({
  _id: z.any(),
  email,
  nickname: z.string().optional(),
  hashedPassword: password.optional(),
  loginMethod: z.enum(["password", "google", "facebook"]),
  socialId: z.string().optional(),
  userLang: z.string().optional(),
  readingLanguages: z.string().array().optional(),
  FavBooks: z.string().array().optional(),
  phoneNum: z.string().optional(),
  role: z.enum(["user", "admin", "agent"]),
  validation: z.object({
    isValid: z.boolean(),
    verificationCode: z.string().optional(),
    expirationDate: z.string().optional()
  }),
  addresses: z.object({
    list: z.object({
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
  tempId: z.string().optional()
})
export const clientGeolocation = z.object({
  accuracy: z.number(),
  latitude: z.number(),
  longitude: z.number(),
})

export const rentalsHistoryClient = rentalsColl.omit({
  deliveryNote: true,
  reader_id: true
})

export const userResults = userStoredDataSchema

  .merge(z.object({
    rental_history: rentalsHistoryClient.array(),
    subscription: subscriptionsStoredData.omit({ cancel_time: true, create_time: true, }).optional(),
  }))
  .merge(z.object({ waitList: waitListClientSchema.array().optional() }))
  .omit({ hashedPassword: true, validation: true, trust_Level: true })



export const userClientSchema = userResults.merge(z.object({
  rental_history: rentalsHistoryClient.array(),
  rentingStats: z.object({
    concurrentRentes: z.number(),
    rentsInPeriod: z.number()
  }).optional()
}))

export const UserRental_agent = rentalsColl.merge(z.object({
  user: z.object({
    _id: z.any(),
    addresses: userClientSchema.shape.addresses,
    email: z.string(),
    phoneNum: z.string(),
  }),
  swapWith: rentalsColl,
}))


export const UpdateUserMutationSchema = userStoredDataSchema.pick(
  {
    nickname: true,
    email: true,
    hashedPassword: true,
    validation: true,
    profile_picture_url: true,
    userLang: true,
    phoneNum: true,
    tempId: true
  }).partial()

  
export const clientUpdateUserMutationSchema = UpdateUserMutationSchema.omit({
  email: true,
  hashedPassword: true,
  validation: true,

})

export const userMutationSchema = z.object({
  email,
  password,
  userLang: z.string(),
  // confirmPassword: password,
})
export const verifyUserMutationSchema = z.object({
  email: z.string().email(),
  verificationCode: z.string().length(verification_code._length),
  // stayLoggedIn: z.boolean()w

})
export const UserResendEmailMutationSchema = z.object({
  email,
})
export const UserSigninMutationSchema = z.object({
  email,
  password,
  stayLoggedIn: z.boolean()
})


