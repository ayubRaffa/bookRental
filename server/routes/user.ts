import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { userMutationSchema, UserResendEmailMutationSchema, UserSigninMutationSchema, verifyUserMutationSchema } from "../../schema/user";
import { HTTPException } from 'hono/http-exception'

import { sign } from 'hono/jwt'
import db from "../mongo/db";
import { generateRandomDigits } from "../../utils/utils";
import { causes, verification_code } from "../../utils/constants";
import { USER } from "../../@types/types";
import { env } from "bun";
import { t } from "../app";
import { addSeconds } from "date-fns";
import Mail from "../../api/NodeMailer";
import context from "../context";
// import { addSeconds } from "react-datepicker/dist/date_utils";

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

export const user = new Hono<context>()
  .put("/register", zValidator("form", userMutationSchema), async (c) => {

    const { email, password, userLang } = c.req.valid('form')

    const { locale } = c.get('i18n')

    console.log("🚀 ~ .put ~ locale:", locale)
    await db.user.get({ email }, ["_id"], "shouldNotExist")

    const hashedPassword = await Bun.password.hash(password, {
      algorithm: "bcrypt",
      cost: 8, // number between 4-31
    });

    // const verificationCode = generateRandomDigits(verificationCode)

    const expirationDate = addSeconds(new Date(), verification_code._age).toISOString()
    const verificationCode = generateRandomDigits(verification_code._length)

    const insertedId = await db.user.add({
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
        expirationDate,
        verificationCode
      },

    })

    //todo send email with verification cde
    /* // * send verification email */
    const mail = await Mail.sendVerificationText(email, {
      nickname: '',
      RanString: customCrypt(verificationCode),
      e: customCrypt(email),
      type: 'signUp',
      userLang: locale || 'en',
    })

    if (mail.length === 0) {
      await db.user.delete(insertedId.toString())
      throw new HTTPException(500, { message: t('sendEmail.sendEmailError', 'something went wrong when sending email') })
    }


    // * notify me
    try {
      Mail.SendMeUpdates.newUser(email, 'undefined')
    } catch (error) { /* empty */ }

    return c.json({ status: "code_sent", email })
  })
  .post("/verify", zValidator("form", verifyUserMutationSchema), async (c) => {

    const { email, verificationCode } = c.req.valid('form')
    const { validation } = await db.user.get({ email }, ["validation"])

    if (validation.isValid)
      throw new HTTPException(400, { message: t("emailVerify.alreadyVerified", "account Already verified, you can sign in now 👍"), cause: causes.not_signed_in })

    if (verificationCode !== validation.verificationCode)
      throw new HTTPException(401, { message: t("emailVerify.cantVerifyAccount", "verification code is not correct") })


    if (!validation.expirationDate || new Date().toISOString() > validation.expirationDate)
      throw new HTTPException(409, { message: t("emailVerify.emailNoLongerValid", "Email verification expired. Please request a new verification email"), cause: causes.resend_verification_mail })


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

    // * notify me
    Mail.SendMeUpdates.isValidated(user.nickname || user.email)

    return c.json(userClient)
  })
  .post("/resendValidationEmail", zValidator("form", UserResendEmailMutationSchema), async (c) => {

    const { email } = c.req.valid('form')

    const { locale } = c.get('i18n')

    const { validation: { isValid } } = await db.user.get({ email }, ["validation"])
    if (isValid)
      throw new HTTPException(400, { message: t("emailVerify.alreadyVerified", "account already validated, you can sign in now"), cause: causes.not_signed_in })

    const expirationDate = addSeconds(new Date(), verification_code._age).toISOString()
    const verificationCode = generateRandomDigits(verification_code._length)

    await db.user.update({ email }).set({
      validation: {
        isValid: false,
        expirationDate,
        verificationCode,
      }
    })

    // * send to string to the user via email
    const mail = await Mail.sendVerificationText(email, {
      nickname: '',
      RanString: customCrypt(verificationCode),
      e: customCrypt(email),
      type: 'signUp',
      userLang: locale,
    })

    if (!mail.length)
      throw new HTTPException(500, { message: t('sendEmail.sendEmailError', 'something went wrong when sending email') })

    //todo user resend validation email request notify me


    return c.json({ status: "code_sent", email, sentAt: new Date().toISOString() })
  })
  .post("/signin", zValidator("form", UserSigninMutationSchema), async (c) => {

    const { email, password } = c.req.valid('form')

    const user = await db.user.get({ email }, ["_id", "hashedPassword"], "shouldExist")



    const { _id, hashedPassword } = user

    const isMatch = await Bun.password.verify(password, hashedPassword);

    if (!isMatch)
      throw new HTTPException(401, { message: t("signIn.passwordIncorrect", "password incorrect") })


    const { validation: { isValid } } = await db.user.get({ email }, ["validation"])

    if (!isValid)
      throw new HTTPException(401, { message: t("emailVerify.needToVerify", "you need to verify you account first"), cause: causes.unverified })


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
    const { locale } = c.get('i18n')



    const { validation: { isValid } } = await db.user.get({ email }, ["validation"])
    if (!isValid)
      throw new HTTPException(401, { message: t("emailVerify.needToVerify", "you need to verify you account first"), cause: causes.unverified })


    const hashedPassword = await Bun.password.hash(password, {
      algorithm: "bcrypt",
      cost: 8, // number between 4-31
    });

    //todo send email

    const expirationDate = addSeconds(new Date(), verification_code._age).toISOString()
    const verificationCode = generateRandomDigits(verification_code._length)

    await db.user.update({ email }).set({
      hashedPassword,
      validation: {
        isValid: true,
        expirationDate,
        verificationCode
      }
    })

    const mail = await Mail.sendVerificationText(email, {
      nickname: '',
      RanString: customCrypt(verificationCode),
      e: customCrypt(email),
      type: 'passReset',
      userLang: locale,
    })

    if (!mail.length)
      throw new HTTPException(500, { message: t('sendEmail.sendEmailError', 'something went wrong when sending email') })


    return c.json({ status: "code_sent", email, sentAt: new Date().toISOString() })
  })



function customCrypt(string: string) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  const bufferArray = Buffer.from(string).toString('base64url').split('')

  const array = bufferArray.map((e) => `${e}${characters.charAt(Math.floor(Math.random() * 10))}`)
  return array.join('')
}
function CustomDecrypt(string: string) {
  const CrypteArray = string.split('')
  const array = CrypteArray.filter((e, i) => i % 2 === 0)

  return Buffer.from(array.join(''), 'base64url').toString('utf-8')
}
