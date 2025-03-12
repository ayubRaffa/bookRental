import { Hono } from 'hono'
import {
  HTTPException
} from 'hono/http-exception'
import nodeMailer from './NodeMailer';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { PARAMS } from './NodeMailer'
const app = new Hono()

  .get('/', (c) => {
    return c.text('Hello Hono!')
  })

  .post('/sendVerificationText', zValidator("json", z.object({ email: z.string(), nickname: z.string(), RanString: z.string(), userLang: z.string(), type: z.string(), e: z.string() })), async (c, next) => {
    const { email, nickname, RanString, userLang, type, e } = c.req.valid("json")
    // if (!email || !nickname || !RanString || !userLang || !type || !e) {
    //   throw new HTTPException(400, { message: "missing data" })

    // }

    const Mail = await nodeMailer()
    // * send verification mail
    const mailer = Mail ? await Mail.sendVerificationText(
      email,
      RanString,
      {
        t: type as PARAMS["t"],
        e,
        userName: nickname,
        lng: userLang as PARAMS["lng"] || 'en',
      },

    ) : { accepted: [] }
    if (mailer.accepted.length === 0) {
      throw new HTTPException(400, { message: `mailer not accepted: ${JSON.stringify(mailer)}` })
      // return res.status(500).send({ error: `mailer not accepted: ${JSON.stringify(mailer)}` })
    }
    return c.json({ email: mailer.accepted })

  })
  .post('/userRental', zValidator("json", z.object({ rent_id: z.string(), operation: z.string() })), async (c, next) => {
    const { rent_id, operation } = c.req.valid("json")


    const Mail = await nodeMailer()
    // * send verification mail
    const mailer = Mail ? await Mail.SendMeUpdates.userRental(
      rent_id,
      operation,

    ) : { accepted: [] }
    if (mailer.accepted.length === 0) {
      throw new HTTPException(400, { message: `mailer not accepted: ${JSON.stringify(mailer)}` })
      // return res.status(500).send({ error: `mailer not accepted: ${JSON.stringify(mailer)}` })
    }
    return c.json({ email: mailer.accepted })

  })
  .post('/subscriptions', zValidator("json", z.object({ subscription_id: z.string(), operation: z.string() })), async (c, next) => {
    const { subscription_id, operation } = c.req.valid("json")


    const Mail = await nodeMailer()
    // * send verification mail
    const mailer = Mail ? await Mail.SendMeUpdates.userSubscription(
      subscription_id,
      operation,

    ) : { accepted: [] }
    if (mailer.accepted.length === 0) {
      throw new HTTPException(400, { message: `mailer not accepted: ${JSON.stringify(mailer)}` })
      // return res.status(500).send({ error: `mailer not accepted: ${JSON.stringify(mailer)}` })
    }
    return c.json({ email: mailer.accepted })

  })
  .post('/SendUpdates/newUser', zValidator("json", z.object({ validated: z.string(), email: z.string() })), async (c, next) => {
    const { validated, email } = c.req.valid("json")


    const Mail = await nodeMailer()
    // * send verification mail
    const mailer = Mail ? await Mail.SendMeUpdates.newUser(
      email,
      validated,

    ) : { accepted: [] }
    if (mailer.accepted.length === 0) {
      throw new HTTPException(400, { message: `mailer not accepted: ${JSON.stringify(mailer)}` })
      // return res.status(500).send({ error: `mailer not accepted: ${JSON.stringify(mailer)}` })
    }
    return c.json({ email: mailer.accepted })

  });

export default app
