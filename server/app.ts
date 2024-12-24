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
import { payPal } from "./routes/payPal"
// import ngrok = require('ngrok')

const app = new Hono<Context>()

const secret = Bun.env.JWT_SECRET!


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
    // const url = await ngrok.connect(3000);
    // console.log("🚀 ~ app.use ~ url:", url)
    await db.connectToGamesDB()


    await next()
    console.count("first")
  } catch (error) {
    console.log("🚀 ~ app.use ~ error:", error)
    if (error instanceof HTTPException) {
      return c.text(
        `${error.message}::${error.cause || ""}`
        , error.status
      );
    }
    // Handle other errors
    return c.text('server error', 500);
  }

})

const apiRoutes = app.basePath("/api")
  .route("/books", books)
  .route("/contributor", contributor)
  .route("/series", series)
  .route("/user", user)
  .route("/payPal", payPal)
  .basePath("/auth")
  .use(async (c, next) => {
    const jwtMiddleware = jwt({
      secret,//c.env.JWT_SECRET

    })
    return jwtMiddleware(c, next)
  })
  .route("/subscriptions", subscriptions)


app.onError((error, c) => {
  console.log("🚀 ~ app.onError ~ error:", error)
  if (error instanceof HTTPException) {
    throw new HTTPException(error.status, { message: `${error.message}::${error.cause || ""}` })

  }
  throw new HTTPException(500, { message: `server error` })

})

export type ApiRoutes = typeof apiRoutes
export default app
