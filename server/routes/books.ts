
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { Hono } from 'hono';
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db';
import { searchParamsObjectSchema, SearchQuerySchema } from '../../schema/queries';
import { fallback } from '@tanstack/router-zod-adapter';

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



  .post("/filters", zValidator("json", searchParamsObjectSchema), async (c) => {
    const query = c.req.valid("json")
    console.log("query.PageNum", query.PageNum)
    console.log("🚀 ~ .get ~ query:", query)
    const { results, remains } = await db.filterBooks(query)
    // console.log("🚀 ~ .get ~ results:", results)
    console.log("🚀 ~ .post ~ remains:", remains)

    return c.json({
      results,
      nextPage: remains ? ((query.PageNum || 1) + 1) : undefined
    })
  })



  .get("/BookSearch", zValidator("query", SearchQuerySchema), async (c) => {
    const query = c.req.valid("query")
    console.log("🚀 ~ .get ~ query:", query)
    const { results, remains } = await db.search(query)
    console.log("🚀 ~ .get ~ results:", results)
    return c.json({
      results,
      nextPage: remains ? ((query.PageNum || 1) + 1) : undefined
    })

  })



  .get("/FastBookSearch", zValidator("query", z.object({ string: z.string().min(3) })), async (c) => {
    console.count("fast")
    const { string } = c.req.valid("query")
    console.log("🚀 ~ .get ~ string:", string)

    const results = await db.fastSearch(string)
    console.log("🚀 ~ .get ~ results:", results)
    return c.json(results)
  })



  .get("/info/:id", zValidator("param", z.string().min(23).max(25)), async (c) => {
    const id = c.req.valid("param")
    console.log("🚀 ~ .get ~ id:", id)
    // if (!isValidMongoDbId(id)) throw new HTTPException(400, { message: "id is not valid" })
    const results = await db.getGameDetails(id)
    return c.json(results)
  })


  .get("/subGenres", async (c) => {
    const results = await db.getAllSubGenres()
    return c.json(results)
  })

 


