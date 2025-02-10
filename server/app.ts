import { logger } from "hono/logger"
import { cors } from 'hono/cors'
import { books } from "./routes/books"
import { Hono } from "hono"
import Context from './context'
import { jwt } from 'hono/jwt'
import type { JwtVariables } from 'hono/jwt'
import {
  HTTPException
} from 'hono/http-exception'
import db from "./mongo/db"
import { contributor } from "./routes/contributor"
import { series } from "./routes/series"
import { user } from "./routes/user"
import { zValidator } from "@hono/zod-validator"
import { z } from "zod"
import { subscriptions } from "./routes/subscriptions"
// import ngrok = require('ngrok')
import { connectReturnType } from "./mongo/connexions";
import updateUser from "./routes/userController/updateUser"
import rentals from "./routes/rentals"
import { causes } from "../utils/constants"
import copies from "./routes/copies"
import waitList from "./routes/userController/waitList"
import bookMarks from "./routes/userController/bookMarks"

const app = new Hono<Context>()

const secret = Bun.env.JWT_SECRET!


export let collections: connectReturnType;
// export let payPal_access_token: string = ""

const saveCollectionsConnexion =
  // const Cors = cors({
  //   origin: 'http://example.com',
  //   allowHeaders: ['X-Custom-Header', 'Upgrade-Insecure-Requests'],
  //   allowMethods: ['POST', 'GET', 'OPTIONS'],
  //   exposeHeaders: ['Content-Length', 'X-Kuma-Revision'],
  //   maxAge: 600,
  //   credentials: true,
  // })

  app.use("*", logger())


app.use(async (c, next) => {
  try {
    await db.connectToGamesDB(
      (c: connectReturnType) => {
        collections = c
      }
    )

    return await next()
  } catch (error) {
    if (error instanceof HTTPException) {
      console.log('error', error)
      return c.text(
        `${error.message}::${error.cause || ""}`
        , error.status
      );
    }
    // Handle other errors
    return c.text('server error', 500);
  }

})

const apiRoutes = app
  // ! visiter
  .basePath("/api")
  .route("/books", books)
  .route("/copies", copies)
  .route("/contributor", contributor)
  .route("/series", series)
  .route("/user", user)
  // ! user
  .basePath("/auth")
  .use(async (c, next) => {
    // console.log('c.req.header', c.)
    const jwtMiddleware = jwt({
      secret,
      // cookie: {
      //   key: "Set-Cookie",
      // }

    })
    return jwtMiddleware(c, next)
  })
  .route("/updateUser", updateUser)
  .route("/waitList", waitList)
  .route("/bookMarks", bookMarks)
  .route("/subscriptions", subscriptions)
  // ! subscriber
  .basePath("/subscriber")
  .use(async (c, next) => {
    // console.count("first")
    // check if user subscription active
    const { _id } = c.get("jwtPayload")

    const subscription = await db.subscription.find({ user_id: _id })
    if (subscription.status === "ACTIVE") {
      const user = await db.user.getUserInfo({ _id }, ["addresses", "phoneNum"])
      if (!user.addresses?.list?.length)
        throw new HTTPException(400, { message: "no address provided", cause: causes.adresses });
      if (!user.phoneNum)
        throw new HTTPException(400, { message: "add phone number provided", cause: causes.adresses });


      c.set("subscription", subscription)
      return await next();
    }

    // if (subscription.status === "CANCELLED")
    // throw new HTTPException(403, { message: "subscription CANCELLED" });

    throw new HTTPException(403, { message: "no active subscription", cause: causes.subscription_inactive });

  })
  .route("/rentals", rentals)


app.onError((error, c) => {
  console.log("🚀 ~ app.onError ~ error:", error)
  if (error instanceof HTTPException) {
    // throw new HTTPException(error.status, { message: `${error.message}::${error.cause || ""}` })
    return c.text(`${error.message}::${error.cause || ""}`, error.status)
  }
  throw new HTTPException(500, { message: `server error` })

})

export type ApiRoutes = typeof apiRoutes
export default app
