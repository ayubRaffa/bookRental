import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
// import db from "../mongo/db";
import Context from "../context";
import { causes, plans } from "../../utils/constants";
import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";
import { RENTALS } from "../../types";
import db from "../mongo/db";

const rentals = new Hono<Context>()
  .get("borrowing_history", async (c) => {
    const { _id } = c.get("jwtPayload")

    const { monthly_period, payPal_plan_id } = c.get("subscription")

    // const UserPlan = plans.find((e) => payPal_plan_id === e.payPal_plan_id)!


    const rentals = await db.rentals.getInfo({ reader_id: _id }, [], ["subscription_period"])

    return c.json(rentals)

  })
  .get("borrower_stats", async (c) => {
    const { _id } = c.get("jwtPayload")

    const { monthly_period, payPal_plan_id } = c.get("subscription")

    // const UserPlan = plans.find((e) => payPal_plan_id === e.payPal_plan_id)!


    const [concurrentRentes, rentsInPeriod] = await Promise.all([
      db.rentals.unReturnedRents(_id),
      db.rentals.rentsInPeriod(_id, monthly_period)
    ])

    return c.json({ concurrentRentes, rentsInPeriod })

  })
  .put(
    "/borrow",
    zValidator("json", z.object({
      swapWith_id: z.string().nullable(), book_id: z.string(), deliveryNote: z.string(), droppingDate: z.string()
    })),
    async (c) => {
      const { book_id, deliveryNote, droppingDate, swapWith_id } = c.req.valid("json")

      const { _id } = c.get("jwtPayload")

      const { monthly_period, payPal_plan_id, } = c.get("subscription")

      const [concurrentRentes, rentsInPeriod] = await Promise.all([
        db.rentals.unReturnedRents(_id),
        db.rentals.rentsInPeriod(_id, monthly_period)
      ])

      const UserPlan = plans.find((e) => payPal_plan_id === e.payPal_plan_id)!

      // check if usr didnt reach max allowed books per subscription period
      if (rentsInPeriod >= UserPlan.max_books_per_month)
        throw new HTTPException(401, { message: "max books per month reached" })


      // check if user did not reach max concurrent books, else offer a SWAP operation
      if (concurrentRentes >= UserPlan?.max_concurrent_books) {
        if (!swapWith_id) throw new HTTPException(401, { message: "max concurrent books reached" })
      }
      //todo swap



      // get book info
      const { title, imageUrl } = await db.resources.getBookInfo(book_id, ["title", "imageUrl"])
      console.log("🚀 ~ title:", title)


      //todo return copies base on its location
      const copy_id = await db.Copies.findAvailableCopy(book_id)


      const rent_id = await db.rentals.add({
        status: "pending",
        requested_on: new Date().toISOString(),
        bookInfo: {
          book_id: new ObjectId(book_id),
          imageUrl,
          title
        },
        copy_id: new ObjectId(copy_id),
        subscription_period: monthly_period,
        droppingDate,
        reader_id: new ObjectId(_id as string),
        swapWith_id,
        deliveryNote
      })

      if (swapWith_id) {
        await db.rentals.update({ _id: swapWith_id }).data({
          status: "returning",
          requestReturn_on: new Date().toISOString(),
          returnDate: droppingDate,
        })
      }



      await db.Copies.update({ _id: copy_id }).data({
        status: "reserved",
        reader_id: new ObjectId(_id as string)
      })

      const status = "pending" as const

      return c.json({
        _id: rent_id,
        // droppingDate,
        status,
        bookInfo: {
          book_id,
          imageUrl,
          title
        },
        copy_id
      })

    })
  .post("/return", zValidator("json", z.object({ rent_id: z.string().optional(), copy_id: z.string().optional(), returnDate: z.string(), swap: z.boolean() })), async (c) => {
    const { copy_id, rent_id, swap, returnDate } = c.req.valid("json")

    await db.rentals.update({ copy_id, _id: rent_id }).data({
      status: "returning",
      requestReturn_on: new Date().toISOString(),
      returnDate,
    })

    return c.json({})

  })
  .post("/cancel", zValidator("json", z.object({ rent_id: z.string().optional() })), async (c) => {
    const { rent_id } = c.req.valid("json")

    const [{ status, copy_id }] = await db.rentals.getInfo({ _id: rent_id }, ["status", "copy_id"])

    if (status !== "pending")
      throw new HTTPException(403, { message: "operation can not be canceled" })

    await db.rentals.update({ _id: rent_id }).data({
      status: "canceled",
      canceled_on: new Date().toISOString(),
    })

    await db.Copies.update({ _id: copy_id }).data({
      status: "available",
    })

    return c.json({})
  })
export default rentals