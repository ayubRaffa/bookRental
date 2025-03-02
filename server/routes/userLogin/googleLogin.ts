import { googleAuth } from "@hono/oauth-providers/google";
import { Hono } from "hono";
import {
  HTTPException
} from 'hono/http-exception'
import db from "../../mongo/db";
import { sign } from "hono/jwt";
import { payload, setHttpOnlyCookie } from "./passwordLogin";
import { USER } from "../../../@types/types";

const client_id = Bun.env.GOOGLE_ID
const client_secret = Bun.env.GOOGLE_SECRET
const secret = Bun.env.JWT_SECRET!
export default new Hono()
  .get(
    '/google',
    googleAuth({
      client_id,
      client_secret,
      scope: ['email', 'profile', "openid"],
      // prompt: "select_account",
      // redirect_uri: "http://localhost:5173/",
    }),
    async (c) => {
      // return c.redirect('https://google.com')
      const googleToken = c.get('token')
      console.log("🚀 ~ token:", googleToken)
      const grantedScopes = c.get('granted-scopes')
      console.log("🚀 ~ grantedScopes:", grantedScopes)
      const userGoogle = c.get('user-google')
      console.log("🚀 ~ user:", userGoogle)
      //todo googleToken

      if (!userGoogle?.email)
        throw new HTTPException(400)

      const { email, name, id, locale, picture } = userGoogle

      const user = {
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
      }

      const insertedId = await db.user.add(user)

      const token = await sign(payload({
        _id: insertedId.toString(),
        email
      }), secret)

      setHttpOnlyCookie(c, token)

      return c.json(user)

    }
  )