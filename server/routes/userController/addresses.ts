import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { userStoredDataSchema } from "../../../schema/user";
import db from "../../mongo/db";
import { ObjectId } from "mongodb";

const userAdresses = new Hono()
  .put("/add", zValidator("json", z.object({ address: userStoredDataSchema.shape.addresses.shape.list.element.omit({ id: true }), isActive: z.boolean() })), async (c) => {

    const { address, isActive } = c.req.valid('json')
    const { unit, city, state, street1, street2 } = address
    console.log(" ~ .put ~ address:", address)
    const { _id, email } = c.get("jwtPayload")

    // let addresses;
    // if (latitude && longitude)
    //   addresses = await googleAPIs.geocoding({
    //     latitude: latitude,
    //     longitude: longitude
    //   })

    // if (!(/Marrakesh/i).test(addresses.plus_code.compound_code))
    //   throw new HTTPException(400, { message: "not from Marrakesh", cause: "city" })

    const addressNewId = new ObjectId().toString()

    const id = await db.user.update({ _id }).address.add({
      id: addressNewId,
      city,
      street1,
      unit,
      state,
      street2,
      // compound_code: addresses.addresses.plus_code.compound_code,
      // formatted_address: addresses.results[0].formatted_address,
    }, isActive)
    console.log("🚀 ~ id ~ id:", id)


    return c.json({ id: addressNewId }, 200)
  })
  .post("/update", zValidator("json", z.object({ active_Address_id: z.string().optional(), coords: userStoredDataSchema.shape.addresses.shape.list.element.partial().optional() })), async (c) => {

    const { coords, active_Address_id } = c.req.valid('json')
    console.log("🚀 ~ .post ~ coords:", coords)

    const { _id } = c.get("jwtPayload")


    await db.user.update({ _id, address_id: coords?.id }).address.update({
      ...(coords && coords)
    }, active_Address_id)


    return c.json({}, 200)
  })
  .delete("/delete", zValidator("json", z.object({ id: z.string() })), async (c) => {
    const { id } = c.req.valid("json")

    const { _id } = c.get("jwtPayload")

    await db.user.update({ _id }).address.delete(id)

    return c.json({ id }, 200)

  })

export default userAdresses