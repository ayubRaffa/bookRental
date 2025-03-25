import { googleAuth } from "@hono/oauth-providers/google";
import { Hono } from "hono";
import {
  HTTPException
} from 'hono/http-exception'
import db from "../../mongo/db";
import { sign } from "hono/jwt";
// import { payload, setHttpOnlyCookie } from "./passwordLogin";
import { APP_INFO, causes } from "../../../utils/constants";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { t } from "../../app";
import { generateRandomDigits } from "../../../utils/utils";
// import { USER } from "../../../@types/types";

const client_id = Bun.env.GOOGLE_ID
const client_secret = Bun.env.GOOGLE_SECRET

const OauthCallBackPath = "/user/loginCallback"

export default new Hono()
  .get(
    '/google',
    async (c, next) => {
      // start oauth flow
      const redirectUri = `${APP_INFO.domain}${OauthCallBackPath}?redirect=${encodeURIComponent(c.req.path)}`;
      console.log("🚀 ~ redirectUri:", redirectUri)
      const oauth = googleAuth({
        client_id,
        client_secret,
        scope: ['email', 'profile', "openid"],
        // redirect_uri: redirectUri
        // prompt: "select_account",
      })
      return await oauth(c, next)
    },
    async (c) => {
      // const googleToken = c.get('token')
      // const grantedScopes = c.get('granted-scopes')
      const userGoogle = c.get('user-google')
      console.log("🚀 ~ userGoogle:", userGoogle)
      //todo googleToken

      if (!userGoogle?.email)
        throw new HTTPException(400)

      const { email, name, id, locale, picture } = userGoogle

      const tempId = generateRandomDigits(10)


      await db.user.update({ email }).set({ tempId })


      const userExists = await db.user.Exists(email)

      if (userExists)
        return c.redirect(`${APP_INFO.domain}${OauthCallBackPath}/${tempId}`)



      await db.user.add({
        email,
        trust_Level: "pathfinder" as const,
        nickname: name,
        loginMethod: "google" as const,
        socialId: id,
        profile_picture_url: picture,
        role: "user" as const,
        userLang: locale,
        addresses: {
          list: [],
        },
        rental_history: [],
        validation: {
          isValid: true,
        },
        tempId
      })

      return c.redirect(`${APP_INFO.domain}${OauthCallBackPath}/${tempId}`)

    }
  )
