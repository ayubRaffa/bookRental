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

const app = new Hono<Context>()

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
  await db.connectToGamesDB()
  return next()
})

const apiRoutes = app.basePath("/api")
  .route("/books", books)
  .route("/contributor", contributor)
  .route("/series", series)

app.use('/auth/*', async (c, next) => {
  try {
    const jwtMiddleware = jwt({
      secret: "secret key" //c.env.JWT_SECRET,
    })
    await jwtMiddleware(c, next)
    return next()
  } catch (error) {
    console.log("🚀 ~ app.use ~ error:", error)
    throw new HTTPException(401, { message: "lskfdj" })
  }
})
app.get('/auth/page', (c, next) => {
  const user_id = c.get('jwtPayload')
  console.log("🚀 ~ app.get ~ user_id:", user_id)
  if (!user_id) {
    throw new HTTPException(401)
  }
  c.set("user_id", user_id)
  return c.json({ message: "ok" })
})

// app.onError((err, e) => {
//   if (err instanceof HTTPException) {
//     // Get the custom response
//     return err.getResponse()
//   }
//   return e.json({ message: "no found" }, 404)
// })

export type ApiRoutes = typeof apiRoutes
export default app
