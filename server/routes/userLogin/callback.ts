import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import db from "../../mongo/db";
import { sign } from "hono/jwt";
import { payload, setHttpOnlyCookie } from "./passwordLogin";
import {
  HTTPException
} from 'hono/http-exception'
import { t } from "../../app";
import { causes } from "../../../utils/constants";

const secret = Bun.env.JWT_SECRET!

export default new Hono()
  .get("/:tempId", zValidator("param", z.object({ tempId: z.string() })), async (c) => {

    const { tempId } = c.req.valid("param")

    const userResults = await db.user.data({ tempId })

    await db.user.update({ tempId }).set({ tempId: "" })

    const token = await sign(payload(tempId.toString(), userResults.email, userResults.role), secret)
    setHttpOnlyCookie(c, token)

    return c.json(userResults)

  })