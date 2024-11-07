
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { Hono } from 'hono';
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db';
import { searchObjectSchema, titleSearchQuerySchema } from '../../schema/queries';

// const bookPostSchema = bookSchema.omit({ _id: true })
// const errorResponse = new Response('Unauthorized', {
//   status: 401,
//   statusText: "",
//   headers: {
//     Authenticate: 'error="invalid_token"',
//   },
// })

const isValidMongoDbId = (id: string) => !!(/^[0-9a-fA-F]{24}$/).test(id)

export const books = new Hono()
  .get("/filters", zValidator("query", searchObjectSchema), async (c) => {
    const query = c.req.valid("query")
    const { results, remains } = await db.filterBooks(query)
    console.log("🚀 ~ .get ~ results:", results)

    return c.json({
      results,
      nextPage: remains ? ((query.PageNum || 1) + 1) : false
    })
  })
  .get("/BookSearch", zValidator("query", titleSearchQuerySchema), async (c) => {
    const query = c.req.valid("query")

    if (query.slim) {
      const results = await db.searchGameTitle(query).fast()
      console.log("🚀 ~ .get ~ results:", results)
      return c.json(results)

    } else {
      const { results, remains } = await db.searchGameTitle(query).article()
      console.log("🚀 ~ .get ~ results:", results)
      return c.json({
        results,
        nextPage: remains ? ((query.PageNum || 1) + 1) : false
      })
    }

  })
  .get("/info/:id{^[0-9a-fA-F]{24}$}", async (c) => {
    const id = c.req.param('id')
    // if (!isValidMongoDbId(id)) throw new HTTPException(400, { message: "id is not valid" })
    const results = await db.getGameDetails(id)
    return c.json(results)
  })


