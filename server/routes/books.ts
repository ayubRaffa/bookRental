
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { bookSchema } from "../../utils/Schema";
import { Hono } from 'hono';
import {
  HTTPException
} from 'hono/http-exception'

const bookPostSchema = bookSchema.omit({ _id: true })
// const errorResponse = new Response('Unauthorized', {
//   status: 401,
//   statusText: "",
//   headers: {
//     Authenticate: 'error="invalid_token"',
//   },
// })

export const books = new Hono()
  .get("/", (c) => {
    throw new HTTPException(400, {  message: "mmmmmm", cause: "fffff" })
    return c.json({ message: "all books" }, 401)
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


