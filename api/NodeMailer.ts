import axios from 'axios';
import { env } from 'bun';
import db from '../server/mongo/db';
import { HonoRequest } from 'hono';

export type MAIL_TYPE = 'signUp' | 'passReset' | 'bookAvailable'

const mailServer = 'http://localhost:3002/mail' //todo change mail server

const isProduction = env.NODE_ENV === "production"



interface Bdy {
  numbers: string
  userLang: string // 'en'|'ar'|'fr'
}

const Mail = {
  sendVerificationText: async (sendTo: string, body: Bdy) => {
    // if (!isProduction) return;
    const mail = await axios
      .post(
        `${mailServer}/sendVerificationText`,
        { ...body, email: sendTo },
      )
      .then((e) => {
        return e.data.email as string[]
      })
      .catch((err) => {
        // console.log("🚀 ~ sendVerificationText: ~ err:", err)
        Mail.SendMeUpdates.errorReport(err)
        return []
      })

    return mail
  },
  SendMeUpdates: {
    // userRequestedBook: async (bookInfo: object) => {
    //   if (!isProduction) return;
    //   await axios
    //     .post(
    //       `${mailServer}/SendMeUpdates/userRequestedAGame`,
    //       bookInfo,
    //     )
    //     .catch((err) => {
    //       Mail.SendMeUpdates.errorReport(err)
    //     })
    // },
    newUser: async (email: string, validated?: boolean) => {
      // if (!isProduction) return;
      await axios
        .post(
          `${mailServer}/SendUpdates/newUser`,
          { email, validated: validated?.toString() || 'false' },
        )
        .then((e) => {
          return e.data.email as string[]
        })
        .catch((err) => {
          Mail.SendMeUpdates.errorReport(err)
        })
    },
    // isValidated: async (userName: string) => {
    //   if (!isProduction) return;
    //   await axios
    //     .post(
    //       `${mailServer}/SendMeUpdates`,
    //       { userName },
    //     )
    //     .catch((err) => {
    //       Mail.SendMeUpdates.errorReport(err)
    //     })
    // },
    errorReport: (error: string | object, req?: HonoRequest<any>, client = false) => {
      // if (!isProduction) {
      //   console.log('error', error)
      //   return
      // }
      axios
        .post(
          `${mailServer}/SendMeUpdates/errorReport`,
          {
            ...(client && { client }),
            text: `${JSON.stringify(error)},  req: ${JSON.stringify(req)}`,
          },
        ).then((e) => {
          return e.data.email as string[]
        })
        .catch((err) => {
          db.logs.store(err)
        })
    },
  },
  userRental: async (rent_id: string, operation: "return" | "cancel" | "borrow" | "swap") => {
    // if (!isProduction) return;
    await axios
      .post(
        `${mailServer}/userRental`,
        { rent_id, operation },
      ).then((e) => {
        return e.data.email as string[]
      })
      .catch((err) => {
        Mail.SendMeUpdates.errorReport(err)
      })
  },
  subscriptions: async (subscription_id: string, operation: 'created' | "revised" | "suspended" | 'expired' | "reactivated") => {
    // if (!isProduction) return;
    await axios
      .post(
        `${mailServer}/subscriptions`,
        { subscription_id, operation },
      ).then((e) => {
        // console.log("🚀 ~ ).then ~ e:", e)
        return e.data.email as string[]
      })
      .catch((err) => {
        console.log("🚀 ~ subscriptions: ~ err:", err.response)
        // Mail.SendMeUpdates.errorReport(err)
      })
  },
}

export default Mail
