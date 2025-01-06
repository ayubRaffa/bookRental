import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import db from "../mongo/db";
import Context from "../context";
import { causes, plans } from "../../utils/constants";
import { HTTPException } from 'hono/http-exception'

const rentals = new Hono<Context>()
  .put("/rent", zValidator("json", z.object({ book_id: z.string(), swap: z.boolean() })), async (c) => {
    const { book_id, swap } = c.req.valid("json")

    const { _id } = c.get("jwtPayload")

    const { monthly_period, payPal_plan_id, } = c.get("subscription")

    // check if user did not reach max concurrent books, else offer a SWAP operation
    const UserPlan = plans.find((e) => payPal_plan_id === e.payPal_plan_id)!
    const concurrentRentes = await db.rentals.unReturnedRents(_id)
    if (concurrentRentes >= UserPlan?.max_concurrent_books)
      throw new HTTPException(401, { message: "max concurrent books reached" })


    // check if usr didnt reach max allowed books per subscription period
    const rentsInPeriod = await db.rentals.rentsInPeriod(_id, monthly_period)
    if (rentsInPeriod >= UserPlan.max_books_per_month)
      throw new HTTPException(401, { message: "max books per month reached" })



    //todo
    // const copy_id = await db.Copies.find(book_id)

    // rent
    const rent_id = await db.rentals.add({
      requested_on: new Date().toISOString(),
      book_id,
      // copy_id,
      subscription_period: monthly_period,
      status: "pending",
      user_id: _id
    })
    return c.json({ rent_id })

  })

export default rentals