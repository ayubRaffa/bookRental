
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


export const books = new Hono()



  .post("/filters", zValidator("json", searchParamsObjectSchema), async (c) => {
    const query = c.req.valid("json")
    const { results, remains } = await db.resources.filter(query)
    const nextPage = remains ? ((query.PageNum || 1) + 1) : undefined
    console.log("🚀 ~ .post ~ nextPage:", nextPage)
    return c.json({
      results,
      nextPage: remains ? ((query.PageNum || 1) + 1) : undefined
    })
  })



  .get("/BookSearch", zValidator("query", SearchQuerySchema), async (c) => {
    const query = c.req.valid("query")
    const { results, remains } = await db.resources.search(query)
    return c.json({
      results,
      nextPage: remains ? ((query.PageNum || 1) + 1) : undefined
    })

  })



  .get("/FastBookSearch", zValidator("query", z.object({ string: z.string().min(3) })), async (c) => {
    const { string } = c.req.valid("query")

    const results = await db.resources.fastSearch(string)
    return c.json(results)
  })



  .get("/info/:_id", zValidator("param", z.object({ _id: z.string().min(23).max(25) })), async (c) => {
    const { _id } = c.req.valid("param")
    const results = await db.resources.getBookDetails(_id)
    return c.json(results)
  })

  .get("/reviews/:legacyId", zValidator("param", z.object({ legacyId: z.string() })), async (c) => {
    const { legacyId } = c.req.valid("param")
    const results = await goodReads.ScrapeReviews(legacyId)
    return c.json(results)
  })

  .get("/quotes/:quotesId", zValidator("param", z.object({ quotesId: z.string() })), async (c) => {
    const { quotesId } = c.req.valid("param")
    const results = await goodReads.ScrapeQuotes(quotesId)
    return c.json(results)
  })


  .get("/subGenres", async (c) => {
    const results = await db.resources.getGenres()
    return c.json(results)
  })
  .get("/similarBooks/:_id", zValidator("param", z.object({ _id: z.string() })), /* zValidator("query", z.object({ genres: z.string().array() })) ,*/ async (c) => {
    const { _id } = c.req.valid("param")
    const results = await db.resources.similarBooks({ _id })
    return c.json(results)
  })
  // .get("/booksInfo", zValidator("query", z.object({ _ids: z.string().array() })), /* zValidator("query", z.object({ genres: z.string().array() })) ,*/ async (c) => {
  //   const { _ids } = c.req.valid("query")
  //   if (!_ids[0]) throw Error("no renting history")

  //   console.log("🚀 ~ .get ~ _ids:", _ids)
  //   const results = await db.resources.getBooksInfo(_ids)
  //   // throw "skdljf"
  //   return c.json(results)
  // })




