import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { UpdateUserMutationSchema, userClientSchema, userMutationSchema, UserResendEmailMutationSchema, UserSigninMutationSchema, verifyUserMutationSchema } from "../../schema/user";
import { HTTPException } from 'hono/http-exception'

import { sign } from 'hono/jwt'
import { z } from "zod";
import db from "../mongo/db";
import { addTime, generateRandomDigits } from "../../utils/utils";
import { causes, verificationCode } from "../../utils/constants";
import { USER } from "../../@types/types";
import { env } from "bun";
import { t } from "../app";

type payload = {
  // email: string,
  _id: string
  email: string
}


const payload = (payload: payload) => ({
  ...payload,
  exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30, // Token expires in 30 days
  iat: Math.floor(Date.now() / 1000), // Issued at timestamp
  permissions: ['read', 'write'],// User's permissions
  // nbf:
})
const secret = Bun.env.JWT_SECRET!

export const user = new Hono()
  .put("/register", zValidator("form", userMutationSchema), async (c) => {

    const { email, password, userLang } = c.req.valid('form')
    console.log("🚀 ~ .post ~ password:", password)

    await db.user.get({ email }, ["_id"], "shouldNotExist")

    const hashedPassword = await Bun.password.hash(password, {
      algorithm: "bcrypt",
      cost: 8, // number between 4-31
    });

    // const verificationCode = generateRandomDigits(verificationCode)

    db.user.add({
      email,
      hashedPassword,
      trust_Level: "pathfinder",
      role: "user",
      userLang,
      addresses: {
        list: [],
      },
      rental_history: [],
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
    const { validation } = await db.user.get({ email }, ["validation"])

    if (validation.isValid)
      throw new HTTPException(400, { message:t("emailVerify.alreadyVerified", "account Already verified, you can sign in now 👍"), cause: causes.not_signed_in })

    if (verificationCode !== validation.verificationCode)
      throw new HTTPException(401, { message: t("emailVerify.cantVerifyAccount","verification code is not correct") })


    if (!validation.expirationDate || new Date().toISOString() > validation.expirationDate)
      throw new HTTPException(409, { message: t("emailVerify.emailNoLongerValid","Email verification expired. Please request a new verification email"), cause: causes.resend_verification_mail })


    const [_, user] = await Promise.all([
      db.user.update({ email }).set({ validation: { isValid: true } }),
      db.user.find({ email })

    ])



    const token = await sign(payload({
      _id: user._id.toString(),
      email: user.email
    }), secret)

    const userClient: USER["client"] = {
      token,
      ...user
    }

    return c.json(userClient)
  })
  .post("/resendValidationEmail", zValidator("form", UserResendEmailMutationSchema), async (c) => {

    const { email } = c.req.valid('form')

    const { validation: { isValid } } = await db.user.get({ email }, ["validation"])
    if (isValid)
      throw new HTTPException(400, { message: t("emailVerify.alreadyVerified","account already validated, you can sign in now"), cause: causes.not_signed_in })

    const verificationCode = generateRandomDigits(6)
    db.user.update({ email }).set({
      validation: {
        isValid: false,
        expirationDate: addTime(3 * 60 * 1000).toISOString(),
        verificationCode,
      }
    })


    return c.json({ status: "code_sent", email, sentAt: new Date().toISOString() })
  })
  .post("/signin", zValidator("form", UserSigninMutationSchema), async (c) => {

    const { email, password } = c.req.valid('form')

    const user = await db.user.get({ email }, ["_id", "hashedPassword"], "shouldExist")



    const { _id, hashedPassword } = user

    const isMatch = await Bun.password.verify(password, hashedPassword);

    if (!isMatch)
      throw new HTTPException(401, { message: t("signIn.passwordIncorrect","password incorrect") })


    const { validation: { isValid } } = await db.user.get({ email }, ["validation"])

    if (!isValid)
      throw new HTTPException(401, { message: t("emailVerify.needToVerify","you need to verify you account first"), cause: causes.unverified })


    const userResults = await db.user.find({ _id })

    const token = await sign(payload({
      _id,
      email
    }), secret)



    // c.header("Set-Cookie", `token=${token};HttpOnly;${env.NODE_ENV !== "dev" ? "Secure" : ""};SameSite=Strict`)

    // console.log("🚀 ~ .post ~ env.NODE_ENV:", env.NODE_ENV)

    return c.json({
      token,
      ...userResults,
    })
  })
  .post("/ResetPassword", zValidator("form", UserSigninMutationSchema), async (c) => {

    const { email, password } = c.req.valid('form')

    const { validation: { isValid } } = await db.user.get({ email }, ["validation"])
    if (!isValid)
      throw new HTTPException(401, { message: t("emailVerify.needToVerify","you need to verify you account first"), cause: causes.unverified })


    const hashedPassword = await Bun.password.hash(password, {
      algorithm: "bcrypt",
      cost: 8, // number between 4-31
    });

    //todo send email

    await db.user.update({ email }).set({
      hashedPassword,
      validation: {
        isValid: true,
        expirationDate: addTime(verificationCode._age).toISOString(),
        verificationCode: generateRandomDigits(verificationCode._length)
      }
    })


    return c.json({ status: "code_sent", email, sentAt: new Date().toISOString() })
  })



