/* eslint-disable import/no-unresolved */
// import MongoStore from 'rate-limit-mongo'
import { getConnInfo } from 'hono/bun'

import { rateLimiter } from "hono-rate-limiter";
/* //! */// @ts-ignore
// import MongoStore from 'rate-limit-mongo'
import { t } from '../app.js';
import context from '../context.js';

// const { MONGO_DB_URI } = process.env

const Wm = {
  default: {
    window: 10 * 60 * 1000, // * 15 minutes
    max: 100,
  },
  user: {
    window: 60 * 1000, // * 1 minute
    max: 5,
  },
  verifyUser: {
    window: 60 * 1000 * 10, // * 1 minute
    max: 5,
  },
  // requests: {
  //   window: 7 * 24 * 60 * 60 * 1000, // * 7 days
  //   max: 3,
  // },
  // urls: {
  //   window: 7 * 24 * 60 * 60 * 1000, // * 7 day
  //   max: { visiter: 5, user: 15 },
  // },
}

export const defaultLimiter = rateLimiter<context>({
  windowMs: Wm.default.window,
  limit: Wm.default.max,
  message: () => t('rateLimit.default', "Too many requests, please wait for a few minutes and try again"),
  keyGenerator: (c) => {
    const _id = c?.get("jwtPayload")?._id
    if (_id) return _id

    const agent = c.req.header('User-Agent')
    const address = c.get("clientAddress")

    return `${address}.${agent}`
  },

})
export const verifyUserLimiter = rateLimiter<context>({
  windowMs: Wm.verifyUser.window,
  limit: Wm.verifyUser.max,
  message: () => t('rateLimit.default', "Too many requests, please wait for a few minutes and try again"),
  keyGenerator: (c) => {
    const agent = c.req.header('User-Agent')
    const address = c.get("clientAddress")

    return `${address}.${agent}`
  },

})

export const userLimiter = rateLimiter<context>({
  windowMs: Wm.user.window,
  limit: Wm.user.max,
  message: () => (t('rateLimit.user', "too many requests, try again after a minute")),
  standardHeaders: true,
  skipFailedRequests: true,
  keyGenerator: (c) => {
    const _id = c?.get("jwtPayload")?._id
    if (_id) return _id

    const agent = c.req.header('User-Agent')
    const address = c.get("clientAddress")

    return `${address}.${agent}`
  },
})

// export const requestsLimiter = rateLimit({
//   windowMs: Wm.requests.window,
//   max: Wm.requests.max,
//   message: () => ({ error: t('rateLimit.requestBook') }),
//   standardHeaders: true,
//   skipFailedRequests: true,
//   keyGenerator: (req: Request & { id?: string }) => req?.id || requestIp.getClientIp(req) || req.ip,
//   store: new MongoStore({
//     uri: `${MONGO_DB_URI}/rateLimiterStore`,
//     // should match windowMs
//     expireTimeMs: Wm.requests.window,
//     collectionName: 'requests',
//     // errorHandler: console.error('error in requests limiter store'),
//   }),
// })

// export const URLsLimiter = rateLimit({
//   windowMs: Wm.urls.window,
//   max: async (req: Request & { clientType?: string }) => {
//     let max = Wm.urls.max.visiter
//     try {
//       const id = await GetUserId(req)
//       if (isInputValid(id, 'mongodb_Id')) max = Wm.urls.max.user
//       req.clientType = 'user'
//     } catch (error: any) {
//       if (error?.status && error?.status === 491) {
//         throw error
//       }
//     }
//     return max
//   },
//   skipFailedRequests: true,
//   requestWasSuccessful: (req: Request & { urls?: URLS }) => !!req?.urls,
//   keyGenerator: async (req: Request & { id?: string }) => {
//     const id = await GetUserId(req).then((e) => e).catch(() => null)
//     return id || requestIp.getClientIp(req) || req.ip
//   },
//   store: new MongoStore({
//     uri: `${MONGO_DB_URI}/rateLimiterStore`,
//     // should match windowMs
//     expireTimeMs: Wm.urls.window,
//     collectionName: 'urls',
//     // errorHandler: console.error('error in urls limiter store'),
//     // see Configuration section for more options and details
//   }),
//   message: (req: Request & { rateLimit: RATE_LIMIT, clientType: string }) => ({ error: t(`rateLimit.urls.${req.clientType === 'user' ? 'user' : 'visiter'}`, 'You have exceeded the maximum number of attempts, sign Up for more downloads'), rateLimit: req?.rateLimit }),
//   standardHeaders: true,
// })
