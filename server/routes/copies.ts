import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";

export default new Hono()

  .get(":book_id", zValidator("param", z.object({ book_id: z.string() })), async (c) => {
    const { book_id } = c.req.valid("param")

    
  })