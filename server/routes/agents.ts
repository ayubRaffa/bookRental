import { Hono } from "hono";
import db from "../mongo/db";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { RENTALS } from "../../@types/types";

export default new Hono()
  .get("/:rent_id", zValidator("param", z.object({ rent_id: z.string().optional() })), async (c) => {
    const { rent_id } = c.req.valid("param")

    const AllRents = await db.agents.rents(rent_id)

    return c.json(AllRents)
  })
  .post("/:rent_id/:operation", zValidator("param", z.object({ operation: z.enum(["returned", "delivering", "rejected", "delivered"]), rent_id: z.string() })), async (c) => {
    const { rent_id, operation } = c.req.valid("param")

    const data: Partial<RENTALS["coll"]> = {}
    const data_secondary: Partial<RENTALS["coll"]> = {}

    switch (operation) {
      case "delivering":
        data.status = "delivering"
        break;
      case "delivered":
        data.status = "reading"
        data.delivered_on = new Date().toISOString()
        break;
      case "rejected":
        //todo
        data.status = "reading"
        break;
      case "returned":
        data.status = "returned"
        data.returned_on = new Date().toISOString()
        const [c] = await db.rentals.getInfo({ _id: rent_id }, ["swapWith_id"])
        if (c.swapWith_id) {
          data_secondary.status = "returned"
          data_secondary.returned_on = new Date().toISOString()
          db.rentals.update({ _id: rent_id }).data(data_secondary)
        }
        break;
      default:
        break;
    }



    await db.rentals.update({ _id: rent_id }).data(data)

    c.json({})
  })