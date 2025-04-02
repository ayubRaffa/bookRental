import { logger } from "hono/logger"
import { books } from "./routes/books"
import { Hono } from "hono"
import context from './context'
import {
  HTTPException
} from 'hono/http-exception'
import db from "./mongo/db"
import { contributor } from "./routes/contributor"
import { series } from "./routes/series"
import { subscriptions } from "./routes/subscriptions"
import { connectReturnType } from "./mongo/connexions";
import updateUser from "./routes/userController/updateUser"
import { borrowInfo, rentals } from "./routes/rentals"
import copies from "./routes/copies"
import waitList from "./routes/userController/waitList"
import bookMarks from "./routes/userController/bookMarks"
import { useTranslation, TranslationFunction } from '@intlify/hono'
import fr from './middleware/locales/translations/fr'
import { defaultLimiter, userLimiter } from "./middleware/rateLimit"
import { secureHeaders } from 'hono/secure-headers'
import { getConnInfo } from "hono/bun"
import i18nMiddleware from "./middleware/i18n"
import Mail from "../api/NodeMailer"
import { subscriberVerification } from "./middleware/subscriberVerification"
import { authUser } from "./middleware/authUser"
// define resource schema, as 'en' is master resource schema

import { cors } from 'hono/cors'
import googleLogin from "./routes/userLogin/googleLogin"
import passwordLogin from "./routes/userLogin/passwordLogin"
import callback from "./routes/userLogin/callback"
import agents from "./routes/agents"
import agentsVerification from "./middleware/agentsVerification"
export let collections: connectReturnType;
export let t: TranslationFunction<typeof fr>


const app = new Hono<context>()

app.use("*", logger())


app.use('*', i18nMiddleware)




app.use(secureHeaders())

app.use((c, next) => {
  const info = getConnInfo(c)
  c.set("clientAddress", info.remote.address)
  return next()
})


app.use(async (c, next) => {
  try {

    t = useTranslation(c)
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

app.use('*', cors())

const apiRoutes = app
  // ! visiter
  .use(defaultLimiter)
  .basePath("/api")
  .route("/books", books)
  .route("/copies", copies)
  .route("/contributor", contributor)
  .route("/series", series)
  .route("/password_login", passwordLogin)
  .route("/social_login", googleLogin)
  .route("/callback", callback)
  // ! user
  .basePath("/auth")
  .use(authUser)
  .use(userLimiter)
  .route("/updateUser", updateUser)
  .route("/waitList", waitList)
  .route("/bookMarks", bookMarks)
  .route("/subscriptions", subscriptions)
  .route("/borrowInfo", borrowInfo)
  // ! subscriber
  .use("/subscriber")
  .use(subscriberVerification)
  .route("/subscriber/rentals", rentals)
  // ! agents
  .basePath("agent")
  .use(agentsVerification)
  .route("/rents", agents)


app.onError((error, c) => {
  Mail.SendMeUpdates.errorReport(error, c.req)

  if (error instanceof HTTPException) {
    // throw new HTTPException(error.status, { message: `${error.message}::${error.cause || ""}` })
    return c.text(`${error.message}::${error.cause || ""}`, error.status)
  }
  // throw new HTTPException(500, { message: t("something_went_wrong") })
  return c.text(t("an_error_occurred"), 500);


})

export type ApiRoutes = typeof apiRoutes
export default app
