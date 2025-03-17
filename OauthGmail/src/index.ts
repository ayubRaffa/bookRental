import { Hono } from 'hono'
import {
  HTTPException
} from 'hono/http-exception'
import nodeMailer from './NodeMailer';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { PARAMS } from './NodeMailer'
import { logger } from "hono/logger"



const app = new Hono()

  .use("*", logger())

  .basePath("/mail")

  .post('/sendVerificationText', zValidator("json", z.object({ email: z.string(), numbers: z.string(), userLang: z.string(), })), async (c, next) => {
    const { email, numbers, userLang } = c.req.valid("json")


    const Mail = await nodeMailer()
    const mailer = await Mail.sendVerificationText(
      email,
      numbers,
      {
        lng: userLang as PARAMS["lng"] || 'en',
      },
    )
    if (!mailer.accepted.length)
      throw new HTTPException(400, { message: `mailer not accepted: ${JSON.stringify(mailer)}` })

    return c.json({ email: mailer.accepted })

  })
  .post('/userRental', zValidator("json", z.object({ rent_id: z.string(), operation: z.string() })), async (c, next) => {
    const { rent_id, operation } = c.req.valid("json")


    const Mail = await nodeMailer()
    const mailer = await Mail.SendMeUpdates.userRental(rent_id, operation,)

    if (!mailer.accepted.length)
      throw new HTTPException(400, { message: `mailer not accepted: ${JSON.stringify(mailer)}` })

    return c.json({ email: mailer.accepted })

  })
  .post('/subscriptions', zValidator("json", z.object({ subscription_id: z.string(), operation: z.string() })), async (c, next) => {
    const { subscription_id, operation } = c.req.valid("json")

    console.log("🚀 ~ .post ~ subscription_id:", subscription_id)

    const Mail = await nodeMailer()
    const mailer = await Mail.SendMeUpdates.userSubscription(subscription_id, operation)
    if (!mailer.accepted.length)
      throw new HTTPException(400, { message: `mailer not accepted: ${JSON.stringify(mailer)}` })

    return c.json({ email: mailer.accepted })

  })
  .post('/SendUpdates/newUser', zValidator("json", z.object({ validated: z.string(), email: z.string() })), async (c, next) => {
    const { validated, email } = c.req.valid("json")


    const Mail = await nodeMailer()
    const mailer = await Mail.SendMeUpdates.newUser(email, validated,)

    if (!mailer.accepted.length)
      throw new HTTPException(400, { message: `mailer not accepted: ${JSON.stringify(mailer)}` })

    return c.json({ email: mailer.accepted })

  });


app.onError((error, c) => {
  console.log('error', error)

  return c.text(error.message, 500)


})


export default {
  port: 3002,
  fetch: app.fetch,
}