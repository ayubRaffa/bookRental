import { logger } from "hono/logger"

import { books } from "./routes/books"
import { Hono } from "hono"


const app = new Hono()

app.use("*", logger())

app.get('/api', (c) => {
  return c.json('Hello Hono !')
})

const apiRoutes = app.basePath("/api").route("/books", books)

export type ApiRoutes = typeof apiRoutes
export default app