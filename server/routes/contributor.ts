
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { Hono } from 'hono';
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db';
import goodReads from '../../api/goodReads';

export const contributor = new Hono()



  .get("/Info/:_id",
    zValidator("param", z.object({ _id: z.string().min(23).max(25) })),
    zValidator("query", z.object({ legacyId: z.string().optional() })),
    async (c) => {
      const param = c.req.valid("param")
      const query = c.req.valid("query")
      console.log("🚀 ~ query:", query)

      const [result, info] = await Promise.all([
        db.getContributorDetails(param._id),
        goodReads.ScrapeContributorData(query.legacyId)
      ])

      // const result = await db.getContributorDetails(contributor._id)
      // const scape = await goodReads.ScrapeContributorData(result.legacyId)
      console.log("🚀 ~ info:", info)
      return c.json({
        ...result,
        info
      })
    })


