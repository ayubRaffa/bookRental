import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import db from "../../mongo/db";
import { HTTPException } from 'hono/http-exception'
import { causes } from "../../../utils/constants";
import { t } from "../../app";

export default new Hono()
  .get("/", async (c) => {
    const { _id } = c.get("jwtPayload")

    const { bookMarks } = await db.user.get({ _id }, ["bookMarks"])
    if (!bookMarks || !bookMarks.length)
      throw new HTTPException(404, { message: t("user.noFavs", "no saved books found,"), cause: causes.no_resource })


    const results = await db.resources.getBooksFromIds(bookMarks)

    return c.json(results)
  })
  .post("/add", zValidator("json", z.object({ book_id: z.string() })), async (c) => {

    const { book_id } = c.req.valid('json')

    const { _id } = c.get("jwtPayload")

    const { bookMarks } = await db.user.get({ _id }, ["bookMarks"])
    if (bookMarks && bookMarks?.length > 20)
      throw new HTTPException(429, { message: t("user.maxSavingBook", "max saves books allowed reached, remove some bookmarks and retry") })

    await db.user.update({ _id }).bookMarks.saveBook(book_id)


    return c.json({})
  })
  .delete("/remove", zValidator("json", z.object({ book_id: z.string() })), async (c) => {

    const { book_id } = c.req.valid('json')

    const { _id } = c.get("jwtPayload")

    await db.user.update({ _id }).bookMarks.removeBook(book_id)



    return c.json({})
  })