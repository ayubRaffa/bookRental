/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable import/no-unresolved */
// import createHttpError from 'http-errors';
import { createTransport } from 'nodemailer';
import { readFileSync } from 'fs'
import { google } from 'googleapis';
import { OAuth2Client as OAuth2ClientType } from 'google-auth-library';
import { APP_INFO, } from '../../utils/constants';
// import { log } from '../middleWare/Loggers.js';
import {
  HTTPException
} from 'hono/http-exception'




const { domain: appDomain, name: appName, email: appEmail, designer, deliveryAgent } = APP_INFO

const { OAUTH2_CLIENT_SECRET, NODE_ENV } = process.env
// console.log('🚀 ~ OAUTH2_CLIENT_SECRET:', OAUTH2_CLIENT_SECRET)

const domain = `https://www.${appDomain}`
const logo = `${domain}/locales/emailAssets/logo_white.png`
const favicon = `${domain}/locales/emailAssets/logo_head_45x64.png`

const RedirectUrls = {
  emailVerification: "",
  bookPathName: ""
}


const subjects = {
  VerificationText: {
    en: 'account verification',
    fr: 'vérification de compte',
    ar: 'التحقق من الحساب',
  },
  bookRequested: {
    en: 'game requested is now available',
    fr: 'Le jeu demandé est disponible',
    ar: 'تم توفير اللعبة',
  },
}

const RedirectUri = 'https://developers.google.com/oauthplayground'
const RefreshToken = '1//04_ayv9-avf7qCgYIARAAGAQSNwF-L9Ireakn_OS76HoiNQ9MSZUR7lix6BROUIsXxa3CUcibFF2mteRXT65GDc1aeTuUxSo4zxA'
const OAuth2ClientId = '997676261589-35f72k18a05qkgie0qg6gpq1sot92t1m.apps.googleusercontent.com'


let Oauth2Client: OAuth2ClientType | undefined
function Credentials() {
  if (Oauth2Client) return Oauth2Client
  Oauth2Client = new google.auth.OAuth2(OAuth2ClientId, OAUTH2_CLIENT_SECRET, RedirectUri)
  Oauth2Client.setCredentials({ refresh_token: RefreshToken })
  return Oauth2Client
}

export type PARAMS = {
  e?: string
  t: 'signUp' | 'passReset' | 'gameAvailable'
  userName: string
  lng: 'ar' | 'fr' | 'en'
}
export default async function nodeMailer() {
  try {
    // if (NODE_ENV !== 'production') return null
    const accessToken = await Credentials()?.getAccessToken()
    const transporter = createTransport({
      // @ts-ignore
      service: 'gmail',
      // host: 'smtp.gmail.com', // 'smtp.ethereal.email',
      auth: {
        type: 'oauth2',
        user: appEmail,
        clientId: OAuth2ClientId,
        clientSecret: OAUTH2_CLIENT_SECRET,
        refreshToken: RefreshToken,
        accessToken,
      },
      // port: 587,
      tls: { rejectUnauthorized: false },
      // secure: false, // true for 465, false for other ports
      // auth: {
      //   user: 'raffa4991games@gmail.com', // 'herminia.reinger@ethereal.email ', // generated ethereal user
      //   pass: '1234AZERqsdfwxcv', // generated ethereal password
      // },
    });

    const sendVerificationText = async (sendTo: string, string: string, Params: PARAMS) => {
      const info = await transporter.sendMail({
        from: `${appName} coop <${appEmail}>`, // sender address
        to: sendTo, // list of receivers
        // subject: t('sendEmail.accountVerification', 'account verification') || 'account verification', // Subject line
        subject: subjects.VerificationText[Params.lng], // Subject line
        // text: 'Hello',
        html: mailHtml(
          `${domain}${RedirectUrls.emailVerification}/${string}?${new URLSearchParams(Params)}`,
          Params,
        ), // html body
      });

      // if (info.rejected.length > 0) throw createHttpError(500, t('sendEmail.sendEmailError', 'something went wrong when sending email') || '')
      return info
    }

    const RequestedBookNotification = async (sendTo: string, Params: PARAMS & { bookId: string, bookImgLink: string, bookName: string }) => {
      const info = await transporter.sendMail({
        from: `${appName} coop <${appEmail}>`, // sender address
        to: sendTo,
        subject: subjects.bookRequested[Params.lng],
        // text: '',
        html: mailHtml(
          `${domain}/${RedirectUrls.bookPathName}/${Params.bookId}`,
          Params,
        ), // html body

      })
      // console.log('Message sent: %s', info.messageId);
      // console.log('Preview URL: %s', getTestMessageUrl(info));
      return info
    }

    const SendMeUpdates = {
      userRental: async (rent_id: string, operation: string) => transporter.sendMail({
        from: appName,
        to: deliveryAgent.email,
        subject: 'user book rental operation',
        text: `rent_id:  ${rent_id},  operation: ${operation} `,
      }),
      userSubscription: async (subscription_id: string, operation: string) => transporter.sendMail({
        from: appName,
        to: deliveryAgent.email,
        subject: 'subscription ',
        text: `subscription_id:  ${subscription_id},  operation: ${operation} `,
      }),
      userRequestedABook: (book_id: string) => transporter.sendMail({
        from: appName,
        to: designer.email,
        subject: 'user Requested A book',
        text: `insertedId:  ${book_id}, `,
      }),
      newUser: (userName: string, validated: string) => transporter.sendMail({
        from: appName,
        to: designer.email,
        subject: 'there is a new user',
        text: `
        user name:  ${userName},
        validated: ${validated}
         `,
      }),
      isValidated: (userName: string) => transporter.sendMail({
        from: appName,
        to: designer.email,
        subject: `user ${userName}, validate his email`,

      }),
      errorReport: (error: string | object, client = false) => transporter.sendMail({
        from: appName,
        to: designer.email,
        subject: client ? 'client error occurred' : 'error occurred',
        text: error.toString(),

      }),
    }


    return { sendVerificationText, RequestedBookNotification, SendMeUpdates }
  } catch (error) {
    // console.log('error', error)
    // log.error('NodeMailer error', { error })
    throw new HTTPException(500)
  }
}

const mailHtml = (href: string, params: PARAMS & { gameImgLink?: string, gameName?: string }) => {
  const { userName = 'friend', t: type, gameName, gameImgLink } = params
  // const { lng } = params
  const lng = 'en'
  // if (!(/^(ar|fr|en)$/).test(lng)) lng = 'en'
  // if ((/ar/).test(params.lng)) lng = 'ar'; else if ((/fr/).test(params.lng)) lng = 'fr'

  function replace(html: string) {
    return html.replaceAll(/\n\s*/g, ' ')
      .replaceAll(/{appName}|{logo}|{appDomain}|{extension}|{href}|{userName}|{appEmail}|{favicon}|{gameName}|{gameImgLink}/g, (e) => {
        switch (e) {
          case '{appName}': return appName
          case '{appDomain}': return appDomain
          case '{logo}': return logo
          case '{appEmail}': return appEmail
          case '{userName}': return userName
          case '{href}': return href
          case '{extension}': return ".com"//todo
          case '{favicon}': return favicon
          case '{gameName}': return gameName as string
          case '{gameImgLink}': return gameImgLink as string
          default:
            // log.error('🚀 ~ file: NodeMailer.ts:89 ~ .replaceAll ~ e:', e)
            return e
        }
      })
  }
  switch (type) {
    case 'passReset':
      return replace(readFileSync(`../models/${lng}/passwordReset.html`, 'utf-8'))
    case 'gameAvailable':
      return replace(readFileSync(`../models/${lng}/gameAvailable.html`, 'utf-8'))
    default:
      return replace(readFileSync(`../models/${lng}/emailConfirm.html`, 'utf-8'))
  }
}
