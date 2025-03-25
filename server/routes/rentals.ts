import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
// import db from "../mongo/db";
import Context from "../context";
import { causes, plans } from "../../utils/constants";
import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";
// import { RENTALS } from "../../@types/types";
import db from "../mongo/db";
import { t } from "../app";
import Mail from "../../api/NodeMailer";

export const rentals = new Hono<Context>()
  .put(
    "/borrow",
    zValidator("json", z.object({
      swapWith_id: z.string().nullable(), book_id: z.string(), deliveryNote: z.string(), droppingDate: z.string()
    })),
    async (c) => {
      const { book_id, deliveryNote, droppingDate, swapWith_id } = c.req.valid("json")

      const { _id } = c.get("jwtPayload")

      const { payPal_plan_id, } = c.get("subscription")

      const [concurrentRentes, rentsInPeriod] = await Promise.all([
        db.rentals.unReturnedRents(_id),
        db.rentals.rentsInPeriod(_id)
      ])

      const UserPlan = plans.find((e) => payPal_plan_id === e.payPal_plan_id)!

      // check if usr didnt reach max allowed books per subscription period
      if (rentsInPeriod >= UserPlan.max_books_per_month)
        throw new HTTPException(401, { message: t("rentals.maxPerM", "max books per month reached"), cause: causes.maxBookPMReached })


      // check if user did not reach max concurrent books, else offer a SWAP operation
      if (concurrentRentes >= UserPlan?.max_concurrent_books) {
        if (!swapWith_id) throw new HTTPException(401, { message: t("rentals.maxConcurrentBooks", "max concurrent books to borrow has been reached,"), cause: causes.maxConcurrentBooks })
      }
      //todo swap



      // get book info
      const { details: { title, imageUrl } } = await db.resources.getBookInfo(book_id, ["title", "imageUrl"])

      //todo return copies base on its location
      const copy_id = await db.Copies.findAvailableCopy(book_id)

      const [rent_id] = await Promise.all([
        db.rentals.add({
          status: "pending",
          requested_on: new Date().toISOString(),
          bookInfo: {
            book_id: new ObjectId(book_id),
            imageUrl,
            title
          },
          copy_id: new ObjectId(copy_id.toString()),
          // subscription_period: monthly_period,
          // rentalDate: new Date().toISOString(),
          dropping_Date_requested: droppingDate,
          reader_id: new ObjectId(_id.toString() as string),
          swapWith_id,
          deliveryNote
        }),

        db.Copies.update({ _id: copy_id.toString() }).data({
          status: "reserved",
          reader_id: new ObjectId(_id.toString() as string)
        })
      ])


      if (swapWith_id) {
        // update swappedWith book
        await db.rentals.update({ _id: swapWith_id }).data({
          status: "returning",
          request_Return_on: new Date().toISOString(),
          swapWith_id: rent_id,
          returnDate: droppingDate,
        })
      }
      //
      Mail.userRental(rent_id, "borrow")


      return c.json({
        rent: {
          _id: rent_id,
          droppingDate,
          requested_on: new Date().toISOString(),
          swapWith_id,
          status: "pending" as const,
          bookInfo: {
            book_id,
            imageUrl,
            title
          },
          copy_id
        },
        swappedWith: swapWith_id ? {
          _id: swapWith_id,
          status: "returning" as const,
          requestReturn_on: new Date().toISOString(),
          swapWith_id: rent_id,
          returnDate: droppingDate,
        } : undefined
      })

    })
  .post("/return", zValidator("json", z.object({ rent_id: z.string(), returnDate: z.string(), swap: z.boolean() })), async (c) => {
    const { rent_id, returnDate } = c.req.valid("json")

    await db.rentals.update({ _id: rent_id }).data({
      status: "returning",
      request_Return_on: new Date().toISOString(),
      returnDate,
    })

    Mail.userRental(rent_id, "return")


    return c.json({})

  })
  .post("/cancel", zValidator("json", z.object({ cancelReason: z.string(), rent_id: z.string() })), async (c) => {
    const { rent_id, cancelReason } = c.req.valid("json")

    const [{ status, copy_id, swapWith_id }] = await db.rentals.getInfo({ _id: rent_id }, ["status", "copy_id", "swapWith_id"])
    if (status !== "pending")
      throw new HTTPException(403, { message: t("rentals.canNotCancel", "operation can not be canceled") })

    await Promise.all([
      db.rentals.update({ _id: rent_id }).data({
        status: "canceled",
        canceled_on: new Date().toISOString(),
        dropping_Date_requested: undefined,
        deliveryNote: undefined,
        requested_on: undefined,
        cancelReason
      }),
      db.Copies.update({ _id: copy_id.toString() }).data({
        status: "available",
      })
    ])


    if (swapWith_id) {
      // update swappedWith book
      await db.rentals.update({ _id: swapWith_id.toString() }).data({
        status: "reading",
        dropping_Date_requested: undefined,
        swapWith_id: undefined,
        returnDate: undefined,
      })

    }

    Mail.userRental(rent_id, "cancel")


    return c.json({
      swappedWith: swapWith_id ? {
        _id: swapWith_id,
        status: "reading" as const,
        requestReturn_on: undefined,
        swapWith_id: undefined,
        returnDate: undefined,
      } : undefined
    })
  })


export const borrowInfo = new Hono<Context>()
  .get("history", async (c) => {
    const { _id } = c.get("jwtPayload")


    const rentals = await db.rentals.getInfo({ reader_id: _id }, [], ["deliveryNote"])

    return c.json(rentals)

  })
  .get("stats", async (c) => {
    const { _id } = c.get("jwtPayload")

    // const { monthly_period, payPal_plan_id } = c.get("subscription")

    // const UserPlan = plans.find((e) => payPal_plan_id === e.payPal_plan_id)!


    const [concurrentRentes, rentsInPeriod] = await Promise.all([
      db.rentals.unReturnedRents(_id),
      db.rentals.rentsInPeriod(_id)
    ])

    return c.json({ concurrentRentes, rentsInPeriod })

  })


// export default rentals