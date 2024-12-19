import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { userClientSchema, userMutationSchema, UserResendEmailMutationSchema, UserSigninMutationSchema, verifyUserMutationSchema } from "../../schema/user";
import { HTTPException } from 'hono/http-exception'

import { sign } from 'hono/jwt'
import { z } from "zod";
import db from "../mongo/db";
import { addTime, generateRandomDigits } from "../../utils/utils";
import { verificationCode } from "../../utils/constants";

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
const secret = Bun.env.JWT_SECRET || "4991_test"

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

    // const verificationCode = generateRandomDigits(verificationCode)

    db.addUser({
      email,
      hashedPassword,
      memberShipStatus: "inactive",
      trust_Level: "pathfinder",
      subscription: null,
      role: "user",
      userLang,
      validation: {
        isValid: false,
        expirationDate: addTime(verificationCode._age).toISOString(),
        verificationCode: generateRandomDigits(verificationCode._length)
      },

    })

    //todo send email with verification cde

    return c.json({ status: "code_sent", email })
  })


  .post("/verify", zValidator("form", verifyUserMutationSchema), async (c) => {

    const { email, verificationCode } = c.req.valid('form')
    const user = await db.findUser(email)

    if (user.validation.isValid)
      throw new HTTPException(400, { message: "account Already verified, you can sign in now 👍", cause: "sign_in" })

    if (verificationCode !== user.validation.verificationCode)
      throw new HTTPException(401, { message: "verification code is not correct" })


    if (!user.validation.expirationDate || new Date().toISOString() > user.validation.expirationDate)
      throw new HTTPException(409, { message: "Email verification expired. Please request a new verification email.", cause: "resend_verification_mail" })


    await db.updateUser(email).ValidateUser({ isValid: true })




    const token = await sign(payload({
      _id: user._id.toString(),
      role: user.role
    }), secret)

    const userClient = {
      token,
      ...user,
      validation: undefined,
      hashedPassword: undefined,
      trust_Level: undefined

    }

    return c.json(userClient)
  })
  .post("/resendEmail", zValidator("form", UserResendEmailMutationSchema), async (c) => {

    const { email } = c.req.valid('form')

    const user = await db.findUser(email)


    const verificationCode = generateRandomDigits(6)
    db.updateUser(email).ValidateUser({
      isValid: false,
      expirationDate: addTime(3 * 60 * 1000).toISOString(),
      verificationCode,
    })


    return c.json({ status: "code_sent", email, sentAt: new Date().toISOString() })
  })

  .post("/signin", zValidator("form", UserSigninMutationSchema), async (c) => {

    const { email, password } = c.req.valid('form')
    console.log("🚀 ~ .post ~ email:", email)
    console.log("🚀 ~ .post ~ password:", password)

    const user = await db.findUser(email)

    const isMatch = await Bun.password.verify(password, user.hashedPassword);

    if (!isMatch)
      throw new HTTPException(401, { message: "password incorrect" })

    if (!user.validation.isValid)
      throw new HTTPException(401, { message: "you need to verify you account first", cause: "unverified" })


    const token = await sign(payload({
      _id: user._id.toString(),
      role: user.role
    }), secret)

    const userClient = {
      token,
      ...user,
      validation: undefined,
      hashedPassword: undefined,
      trust_Level: undefined

    }


    return c.json(userClient)
  })



