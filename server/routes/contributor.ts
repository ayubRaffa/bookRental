
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { Hono } from 'hono';
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db';
import goodReads from '../../api/goodReads';

export const contributor = new Hono()



  .get("/Info/:_id", zValidator("param", z.object({ _id: z.string().min(23).max(25) })), async (c) => {
    const contributor = c.req.valid("param")

    const result = await db.getContributorDetails(contributor._id)
    // const scape = await goodReads.ScrapeContributorData(result.legacyId)
    return c.json(result)
  })


