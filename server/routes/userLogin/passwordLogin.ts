import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { userMutationSchema, UserResendEmailMutationSchema, UserSigninMutationSchema, verifyUserMutationSchema } from "../../../schema/user";
import { HTTPException } from 'hono/http-exception'

import { sign } from 'hono/jwt'
import db from "../../mongo/db";
import { generateRandomDigits } from "../../../utils/utils";
import { APP_INFO, causes, verification_code } from "../../../utils/constants";
import { USER } from "../../../@types/types";
import { env } from "bun";
import { t } from "../../app";
import { addDays, addMonths, addSeconds } from "date-fns";
import Mail from "../../../api/NodeMailer";
import context from "../../context";
// import { addSeconds } from "react-datepicker/dist/date_utils";
import {
  getCookie,
  getSignedCookie,
  setCookie,
  setSignedCookie,
  deleteCookie,
} from 'hono/cookie'
import { Context } from "hono";
import { verifyUserLimiter } from "../../middleware/rateLimit";

export const setHttpOnlyCookie = (c: Context, token: string,) => {

  return setCookie(c, "Set-Cookie", token, {
    httpOnly: true,
    // sameSite: "None",
    // domain: APP_INFO.domain,
    expires: addMonths(new Date(), 2),
    // maxAge: stayLoggedIn ? 1000 * 60 * 60 * 24 * 7 : 1000 * 60,
    secure: Bun.env.NODE_ENV === "production",


  })
}
export const deleteHttpOnlyCookie = (c: Context) => deleteCookie(c, "Set-Cookie")

export const payload = (_id: string, email: string, role: string) => ({
  _id,
  email,
  role,
  exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30, // Token expires in 30 days
  iat: Math.floor(Date.now() / 1000), // Issued at timestamp
  permissions: ['read', 'write'],// User's permissions
  // nbf:
})

const secret = Bun.env.JWT_SECRET!

export default new Hono<context>()
  .put("/register", zValidator("form", userMutationSchema), async (c) => {

    const { email, password, userLang } = c.req.valid('form')

    const { locale } = c.get('i18n')

    // console.log("🚀 ~ .put ~ locale:", locale)
    await db.user.get({ email }, ["_id"], "shouldNotExist")

    const hashedPassword = await Bun.password.hash(password, {
      algorithm: "bcrypt",
      cost: 6, // number between 4-31
    });

    // const verificationCode = generateRandomDigits(verificationCode)

    const expirationDate = addSeconds(new Date(), verification_code._age).toISOString()
    const verificationCode = generateRandomDigits(verification_code._length)

    await db.user.add({
      email,
      hashedPassword,
      trust_Level: "pathfinder",
      loginMethod: "password",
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

    // const { locale } = c.get("i18n")

    //todo send email with verification cde
    /* // * send verification email */
    const mail = await Mail.sendVerificationText(email, {
      numbers: verificationCode,// customCrypt(verificationCode),
      userLang: locale() || 'en',
    })

    // if (!mail?.length) {
    //   await db.user.delete(insertedId.toString())
    //   throw new HTTPException(500, { message: t('sendEmail.sendEmailError', 'something went wrong when sending email') })
    // }


    // * notify me
    try {
      Mail.SendMeUpdates.newUser(email)
    } catch (error) { /* empty */ }

    return c.json({ status: "code_sent", email })
  })
  .post("/verify", verifyUserLimiter, zValidator("json", verifyUserMutationSchema), async (c) => {

    const { email, verificationCode } = c.req.valid('json')
    const { validation, _id } = await db.user.get({ email }, ["validation"])

    if (validation.isValid)
      throw new HTTPException(400, { message: t("emailVerify.alreadyVerified", "account Already verified, you can sign in now 👍"), cause: causes.not_signed_in })

    if (verificationCode !== validation.verificationCode)
      throw new HTTPException(401, { message: t("emailVerify.cantVerifyAccount", "verification code is not correct") })


    if (!validation.expirationDate || new Date().toISOString() > validation.expirationDate)
      throw new HTTPException(409, { message: t("emailVerify.emailNoLongerValid", "Email verification expired. Please request a new verification email"), cause: causes.resend_verification_mail })

    const tempId = generateRandomDigits(10)

    // const [_, user] = await Promise.all([
    await db.user.update({ email }).set({ validation: { isValid: true }, tempId })


    // const token = await sign(payload(_id.toString(), email), secret)
    // setHttpOnlyCookie(c, token)

    // const userClient: USER["client"] = user

    // * notify me
    Mail.SendMeUpdates.newUser(email, true)

    return c.json({ tempId })
  })
  .post("/resendValidationEmail", zValidator("json", UserResendEmailMutationSchema), async (c) => {

    const { email } = c.req.valid('json')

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
      numbers: verificationCode,
      userLang: locale(),
    })

    if (!mail?.length)
      throw new HTTPException(500, { message: t('sendEmail.sendEmailError', 'something went wrong when sending email') })

    //todo user resend validation email request notify me
    // Mail.SendMeUpdates.newUser(user.nickname || user.email, true)


    return c.json({ status: "code_sent", email, sentAt: new Date().toISOString() })
  })
  .post("/signin", zValidator("json", UserSigninMutationSchema), async (c) => {

    const { email, password, stayLoggedIn } = c.req.valid('json')

    const user = await db.user.get({ email }, ["_id", "hashedPassword"], "shouldExist")


    const { _id, hashedPassword } = user

    if (!hashedPassword)
      throw new HTTPException(401, { message: t("signIn.signInMethodNotValid", "invalid login method"), cause: causes.not_sign_up })

    const isMatch = await Bun.password.verify(password, hashedPassword);

    if (!isMatch)
      throw new HTTPException(401, { message: t("signIn.passwordIncorrect", "password incorrect") })


    const { validation: { isValid } } = await db.user.get({ email }, ["validation"])

    if (!isValid)
      throw new HTTPException(401, { message: t("emailVerify.needToVerify", "you need to verify you account first"), cause: causes.unverified })


    const userResults = await db.user.data({ _id })

    const token = await sign(payload(user._id.toString(), user.email, user.role), secret)
    setHttpOnlyCookie(c, token,)//todo stayLoggedIn)


    return c.json(userResults)
  })
  .post("/ResetPassword", zValidator("json", UserSigninMutationSchema), async (c) => {

    const { email, password } = c.req.valid('json')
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
      numbers: verificationCode, // customCrypt(verificationCode),
      // e: email, //  customCrypt(email),
      // type: 'passReset',
      userLang: locale(),
    })

    if (!mail?.length)
      throw new HTTPException(500, { message: t('sendEmail.sendEmailError', 'something went wrong when sending email') })


    return c.json({ status: "code_sent", email, sentAt: new Date().toISOString() })
  })
  .post("/logOut", async (c) => {
    deleteHttpOnlyCookie(c)
    return c.json({})
  })



// function customCrypt(string: string) {
//   const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
//   const bufferArray = Buffer.from(string).toString('base64url').split('')

//   const array = bufferArray.map((e) => `${e}${characters.charAt(Math.floor(Math.random() * 10))}`)
//   return array.join('')
// }
// function CustomDecrypt(string: string) {
//   const CrypteArray = string.split('')
//   const array = CrypteArray.filter((e, i) => i % 2 === 0)

//   return Buffer.from(array.join(''), 'base64url').toString('utf-8')
// }
