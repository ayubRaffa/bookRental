import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { userMutationSchema, UserSigninMutationSchema, verifyUserMutationSchema } from "../../schema/user";
import { HTTPException } from 'hono/http-exception'

import { sign } from 'hono/jwt'
import { z } from "zod";
import db from "../mongo/db";
import { addTime, generateRandomDigits } from "../../utils/backend";

// type userInfo = z.infer<typeof userInfoSchema>
type payload = {
  // email: string,
  _id: string
  role: string
}




const payload = (payload: payload) => ({
  ...payload,
  exp: Math.floor(Date.now() / 1000) + 60 * 5, // Token expires in 5 minutes
  iat: Math.floor(Date.now() / 1000), // Issued at timestamp
  permissions: ['read', 'write'],// User's permissions
  // nbf:
})
const secret = Bun.env.JWT_SECRET!

export const user = new Hono()
  .put("/register", zValidator("form", userMutationSchema), async (c) => {

    const { email, password, userLang } = c.req.valid('form')
    console.log("🚀 ~ .post ~ password:", password)

    if (await db.isUserExist(email))
      throw new HTTPException(400, { message: "email Already Exist" })

    const hashedPassword = await Bun.password.hash(password, {
      algorithm: "bcrypt",
      cost: 8, // number between 4-31
    });

    const verificationCode = generateRandomDigits(6)

    db.addUser({
      email,
      hashedPassword,
      role: "user",
      userLang,
      validation: {
        isValid: false,
        expirationDate: addTime(3 * 60 * 1000).toISOString(),
        verificationCode
      },

    })

    //todo send email with verification cde

    return c.json({ status: "code_sent", email })
  })


  .post("/verify", zValidator("form", verifyUserMutationSchema), async (c) => {

    const { email, verificationCode } = c.req.valid('form')
    console.log("🚀 ~ .post ~ email:", email)
    console.log("🚀 ~ .post ~ verificationCode:", verificationCode)

    const { _id, role, validation } = await db.findUser(email)

    if (verificationCode !== validation.verificationCode)
      throw new HTTPException(401, { message: "unable t verify user" })

    if (!validation.expirationDate || new Date().toISOString() > validation.expirationDate)
      throw new HTTPException(409, { message: "Email verification expired. Please request a new verification email." })


    await db.updateUser(email).ValidateUser({ isValid: true })




    const token = await sign(payload({
      _id: _id.toString(),
      role
    }), secret)



    return c.json({ email, token, role })
  })

  .post("/signin", zValidator("form", UserSigninMutationSchema), async (c) => {

    const { email, password } = c.req.valid('form')
    console.log("🚀 ~ .post ~ email:", email)
    console.log("🚀 ~ .post ~ password:", password)

    const { hashedPassword, validation, _id, role } = await db.findUser(email)

    const isMatch = await Bun.password.verify(password, hashedPassword);
    if (!isMatch)
      throw new HTTPException(401, { message: "password incorrect" })

    if (!validation.isValid)
      throw new HTTPException(401, { message: "you need to verify you account first", cause: 499 })


    const token = await sign(payload({
      _id: _id.toString(),
      role
    }), secret)


    return c.json({ email, token })
  })



