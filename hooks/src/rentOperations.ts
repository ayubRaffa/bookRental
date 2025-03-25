import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import db from "../../server/mongo/db";

export default new Hono()
  .get("/:rent_id/:operation", zValidator("param", z.object({ rent_id: z.string(), operation: z.string() })), async (c) => {

    const { operation, rent_id } = c.req.valid("param")

    const rent = await db.rentals.data({ _id: rent_id })

    return c.json(rent)
  })