import axios from 'axios';
import { env } from 'bun';
import db from '../server/mongo/db';
import { HonoRequest } from 'hono';

export type MAIL_TYPE = 'signUp' | 'passReset' | 'bookAvailable'

const mailServer = 'http://localhost:3002/mail' //todo change mail server

const isProduction = env.NODE_ENV === "production"


type PARAMS = {
  e?: string
  t: MAIL_TYPE
  userName: string
  lng: string
}

interface Bdy {
  nickname: string
  RanString: string
  e: string
  type: MAIL_TYPE
  userLang: string // 'en'|'ar'|'fr'
}

const Mail = {
  sendVerificationText: async (sendTo: string, body: Bdy) => {
    if (!isProduction) return;
    const mail = await axios
      .post(
        `${mailServer}/sendVerificationText`,
        { ...body, email: sendTo },
      )
      .then((e) => {
        // log.error(`email sent t e.data.email : ${e.data.email}`)
        return e.data.email as string[]
      })
      .catch((err) => {
        Mail.SendMeUpdates.errorReport(err)
        return []
      })

    return mail
  },
  SendMeUpdates: {
    userRequestedAGame: async (gameId: string) => {
      if (!isProduction) return;
      await axios
        .post(
          `${mailServer}/SendMeUpdates/userRequestedAGame`,
          { gameId },
        )
        .catch((err) => {
          Mail.SendMeUpdates.errorReport(err)
        })
    },
    newUser: async (nickname: string, country: string) => {
      if (!isProduction) return;
      await axios
        .post(
          `${mailServer}/SendMeUpdates/newUser`,
          { nickname, country },
        )
        .catch((err) => {
          Mail.SendMeUpdates.errorReport(err)
        })
    },
    isValidated: async (userName: string) => {
      if (!isProduction) return;
      await axios
        .post(
          `${mailServer}/SendMeUpdates/isValidated`,
          { userName },
        )
        .catch((err) => {
          Mail.SendMeUpdates.errorReport(err)
        })
    },
    errorReport: (error: string | object, req?: HonoRequest<any>, client = false) => {
      if (!isProduction) {
        console.log('error', error)
        return
      }
      axios
        .post(
          `${mailServer}/SendMeUpdates/errorReport`,
          {
            ...(client && { client }),
            text: `${JSON.stringify(error)},  req: ${JSON.stringify(req)}`,
          },
        )
        .catch((err) => {
          db.logs.store(err)
        })
    },
  },
}

export default Mail
