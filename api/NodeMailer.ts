/* eslint-disable promise/no-promise-in-callback */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable import/no-unresolved */
// import createHttpError from 'http-errors';
import axios from 'axios';
import { env } from 'bun';
// import { MAIL_TYPE } from '../types/user.js'
// import { log } from '../middleWare/Loggers.js';

export type MAIL_TYPE = 'signUp' | 'passReset' | 'gameAvailable'

const mailServer = 'http://localhost:3002/mail' //todo change mail server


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
    // log.error(`sendVerificationText sendTo : ${sendTo}`)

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
        // log.error(`errr sending email : ${err?.toString()}`)
        return []
      })
    // log.error('Mail.SendMeUpdates.errorReport("mailer not accepted: ', { err });

    // if (!mail) {
    //   throw createHttpError(500)
    // }
    return mail
  },
  SendMeUpdates: {
    userRequestedAGame: async (gameId: string) => {
      await axios
        .post(
          `${mailServer}/SendMeUpdates/userRequestedAGame`,
          { gameId },
        )
        .catch((err) => {
          // log.error('Mail.SendMeUpdates.errorReport("mailer not accepted: ', { err });
        })
    },
    newUser: async (nickname: string, country: string) => {
      await axios
        .post(
          `${mailServer}/SendMeUpdates/newUser`,
          { nickname, country },
        )
        .catch((err) => {
          // log.error('Mail.SendMeUpdates.errorReport("mailer not accepted: ', { err });
        })
    },
    isValidated: async (userName: string) => {
      await axios
        .post(
          `${mailServer}/SendMeUpdates/isValidated`,
          { userName },
        )
        .catch((err) => {
          // log.error('Mail.SendMeUpdates.errorReport("mailer not accepted: ', { err });
        })
    },
    errorReport: (error: string | object, client = false) => {
      if (env.NODE_ENV === "production")
        axios
          .post(
            `${mailServer}/SendMeUpdates/errorReport`,
            {
              ...(client && { client }),
              text: error.toString(),
            },
          )
          .catch((err) => {
            // log.error('Mail.SendMeUpdates.errorReport("mailer not accepted: ', { err });
          })
      else
        console.log('error', error)
    },
  },
}

export default Mail
