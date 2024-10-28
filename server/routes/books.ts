
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { bookSchema } from "../../APIs/Schema";
import { Hono } from 'hono';


const bookPostSchema = bookSchema.omit({ _id: true })
type BOOK = z.infer<typeof bookPostSchema>

export const books = new Hono()
  .get("/", (c) => {
    return c.json({ message: "all books" })
  })
  .post("/", zValidator(
    "json",
    bookPostSchema
  ), (c) => {
    c
    return c.text("all set")
  })
  .get("/:id{[0-9]+}", (c) => {
    const id = parseInt(c.req.param("id"))
    return c.json({})
  })


