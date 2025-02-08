import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import db from "../../mongo/db";

export default new Hono()
  .post("/add", zValidator("json", z.object({ book_id: z.string() })), async (c) => {

    const { book_id } = c.req.valid('json')

    const { _id } = c.get("jwtPayload")

    await db.waitingList.userListsJoinedCount(_id, 3)

    const insertedId = await db.waitingList.add(_id, book_id)


    return c.json({ insertedId })



  })