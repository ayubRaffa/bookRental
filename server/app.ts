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
import { secured } from "./routes/secured"
import { zValidator } from "@hono/zod-validator"
import { z } from "zod"

const app = new Hono<Context>()

const secret = Bun.env.SECRET!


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
    await db.connectToGamesDB()
    return await next()
  } catch (error) {
    if (error instanceof HTTPException) {

      return c.json(error.message, error.status);
    }
    // Handle other errors
    return c.json({ message: 'server error' }, 500);
  }

})

const apiRoutes = app.basePath("/api")
  .route("/books", books)
  .route("/contributor", contributor)
  .route("/series", series)
  .route("/user", user)
  .basePath("/auth")
  .use(async (c, next) => {
    try {
      const jwtMiddleware = jwt({
        secret,//c.env.JWT_SECRET
      })
      await jwtMiddleware(c, next)
      return next()
    } catch (error) {
      console.log("🚀 ~ app.use ~ error:", error)
      throw new HTTPException(403)
    }
  })

  .route("/", secured)

// app.get('/auth/page', (c, next) => {
//   const user_id = c.get('jwtPayload')
//   console.log("🚀 ~ app.get ~ user_id:", user_id)
//   if (!user_id) {
//     throw new HTTPException(401)
//   }
//   c.set("user_id", user_id)
//   return c.json({ message: "ok" })
// })

// app.onError((err, e) => {
//   console.log("🚀 ~ app.onError ~ err:", err)
//   if (err instanceof HTTPException) {
//     // Get the custom response
//     return err.getResponse()
//   }
//   return e.json({ message: "no found" }, 404)
// })

export type ApiRoutes = typeof apiRoutes
export default app
