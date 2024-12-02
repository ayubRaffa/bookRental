
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { Hono } from 'hono';
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db';
import { searchParamsObjectSchema, SearchQuerySchema } from '../../schema/queries';
import { fallback } from '@tanstack/router-zod-adapter';
import goodReads from '../../api/goodReads';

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
    const { results, remains } = await db.filterBooks(query)
    return c.json({
      results,
      nextPage: remains ? ((query.PageNum || 1) + 1) : undefined
    })
  })



  .get("/BookSearch", zValidator("query", SearchQuerySchema), async (c) => {
    const query = c.req.valid("query")
    const { results, remains } = await db.search(query)
    return c.json({
      results,
      nextPage: remains ? ((query.PageNum || 1) + 1) : undefined
    })

  })



  .get("/FastBookSearch", zValidator("query", z.object({ string: z.string().min(3) })), async (c) => {
    const { string } = c.req.valid("query")

    const results = await db.fastSearch(string)
    return c.json(results)
  })



  .get("/info/:_id", zValidator("param", z.object({ _id: z.string().min(23).max(25) })), async (c) => {
    const { _id } = c.req.valid("param")
    const results = await db.getBookDetails(_id)
    return c.json(results)
  })

  .get("/reviews/:legacyId", zValidator("param", z.object({ legacyId: z.string() })), async (c) => {
    const { legacyId } = c.req.valid("param")
    const results = await goodReads.ScrapeReviews(legacyId)
    return c.json(results)
  })

  .get("/quotes/:quotesId", zValidator("param", z.object({ quotesId: z.string() })), async (c) => {
    const { quotesId } = c.req.valid("param")
    console.log("🚀 ~ .get ~ quotesId:", quotesId)
    const results = await goodReads.ScrapeQuotes(quotesId)
    return c.json(results)
  })


  .get("/subGenres", async (c) => {
    const results = await db.getAllSubGenres()
    return c.json(results)
  })




