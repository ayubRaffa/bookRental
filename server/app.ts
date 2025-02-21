import { logger } from "hono/logger"
import { books } from "./routes/books"
import { Hono } from "hono"
import context from './context'
import { jwt } from 'hono/jwt'
import {
  HTTPException
} from 'hono/http-exception'
import db from "./mongo/db"
import { contributor } from "./routes/contributor"
import { series } from "./routes/series"
import { user } from "./routes/user"
import { subscriptions } from "./routes/subscriptions"
import { connectReturnType } from "./mongo/connexions";
import updateUser from "./routes/userController/updateUser"
import { borrowInfo, rentals } from "./routes/rentals"
import { causes } from "../utils/constants"
import copies from "./routes/copies"
import waitList from "./routes/userController/waitList"
import bookMarks from "./routes/userController/bookMarks"
import { defineI18nMiddleware, useTranslation, TranslationFunction } from '@intlify/hono'
import type { Context } from 'hono'
import fr from './middleware/locales/translations/fr'
import ar from './middleware/locales/translations/fr'
import { defaultLimiter, userLimiter } from "./middleware/rateLimit"
import { secureHeaders } from 'hono/secure-headers'
import { getConnInfo } from "hono/bun"
// define resource schema, as 'en' is master resource schema

const secret = Bun.env.JWT_SECRET!


const localeDetector = (ctx: Context): string => {
  try {
    return ctx.req.header("cookie")!.split("i18next=")[1]
  } catch (err) {
    console.log("🚀 ~ localeDetector ~ err:", err)
    return "en"
  }
}


export let collections: connectReturnType;
export let t: TranslationFunction<typeof fr>


const app = new Hono<context>()

app.use("*", logger())



// define middleware with vue-i18n like options
const i18nMiddleware = defineI18nMiddleware({
  locale: localeDetector,
  messages: { ar, fr },
})


app.use('*', i18nMiddleware)



app.use(secureHeaders())

app.use((c, next) => {
  const info = getConnInfo(c)
  c.set("clientAddress", info.remote.address)
  return next()
})


app.use(async (c, next) => {
  t = useTranslation(c)
  try {
    await db.connectToGamesDB(
      (c: connectReturnType) => {
        collections = c
      }
    )

    return await next()
  } catch (error) {
    if (error instanceof HTTPException) {
      return c.text(
        `${error.message}::${error.cause || ""}`
        , error.status
      );
    }
    return c.text('server error', 500);
  }

})

const apiRoutes = app
  // ! visiter
  .use(defaultLimiter)
  .basePath("/api")
  .route("/books", books)
  .route("/copies", copies)
  .route("/contributor", contributor)
  .route("/series", series)
  .route("/user", user)
  // ! user
  .basePath("/auth")
  .use(async (c, next) => {
    const jwtMiddleware = jwt({
      secret,
    })
    return jwtMiddleware(c, next)
  })
  .use(userLimiter)
  .route("/updateUser", updateUser)
  .route("/waitList", waitList)
  .route("/bookMarks", bookMarks)
  .route("/subscriptions", subscriptions)
  .route("/borrowInfo", borrowInfo)
  // ! subscriber
  .basePath("/subscriber")
  .use(async (c, next) => {
    // console.count("first")
    // check if user subscription active
    const { _id } = c.get("jwtPayload")

    const subscription = await db.subscription.find({ user_id: _id })
    if (subscription.status === "ACTIVE") {
      const user = await db.user.get({ _id }, ["addresses", "phoneNum"])
      if (!user.addresses?.list?.length)
        throw new HTTPException(400, { message: t("user.noAddress", "no address provided"), cause: causes.no_address });
      if (!user.phoneNum)
        throw new HTTPException(400, { message: t("user.noPhoneNumber", "no phone number provided"), cause: causes.no_phone_number });


      c.set("subscription", subscription)
      return await next();
    }
    if (subscription.status === "SUSPENDED") {
      //todo
    }

    // if (subscription.status === "CANCELLED")
    // throw new HTTPException(403, { message: "subscription CANCELLED" });

    throw new HTTPException(403, { message: t("noActiveSubscription", "no active subscription"), cause: causes.subscription_inactive });

  })
  .route("/rentals", rentals)


app.onError((error, c) => {
  console.log("🚀 ~ app.onError ~ error:", error)
  if (error instanceof HTTPException) {
    // throw new HTTPException(error.status, { message: `${error.message}::${error.cause || ""}` })
    return c.text(`${error.message}::${error.cause || ""}`, error.status)
  }
  throw new HTTPException(500, { message: t("something_went_wrong") })

})

export type ApiRoutes = typeof apiRoutes
export default app
