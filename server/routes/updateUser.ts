import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import db from "../mongo/db";
import { UpdateUserMutationSchema } from "../../schema/user";
import { USER } from "../../types";

const updateUser = new Hono()
  .post("/updateInfo", zValidator("form", UpdateUserMutationSchema), async (c) => {

    const { email: newEmail, nickname, phoneNum, profile_picture_url, userLang } = c.req.valid('form')

    const { _id, email } = c.get("jwtPayload")

    const newData: USER["update"] = {
      ...(newEmail && { email: newEmail }),
      ...(nickname && { nickname }),
      ...(phoneNum && { phoneNum }),
      ...(profile_picture_url && { profile_picture_url }),
      ...(userLang && { userLang }),

    }

    console.log("🚀 ~ .post ~ newData:", newData)

    await db.user.update({ _id }).set(newData)


    return c.json({ newData })
  })

export default updateUser