
import { zValidator } from '@hono/zod-validator'
import { z } from "zod";
import { Hono } from 'hono';
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db';

export const series = new Hono()



  .get("/Info/:id", zValidator("param", z.string().min(23).max(25)), async (c) => {
    const series = c.req.valid("param")
    const result = await db.getSeriesDetails(series)
    return c.json(result)
  })


