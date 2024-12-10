import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";

export const secured = new Hono()
  .post("/", async (c) => {
    const a = c.get("jwtPayload")
    console.log("🚀 ~ .post ~ c:", a)
    return c.json({ lkdsjf: "lsdkjf" })
  })