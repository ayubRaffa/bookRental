
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { Hono } from 'hono';
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db';

export const series = new Hono()



  .get("/Info/:_id", zValidator("param", z.object({ _id: z.string().min(23).max(25) })), async (c) => {
    const series = c.req.valid("param")
    // console.log("🚀 ~ .get ~ series:", series)
    const result = await db.resources.getSeriesDetails(series._id)
    return c.json(result)
  })
