import { googleAuth } from "@hono/oauth-providers/google";
import { Hono } from "hono";
import {
  HTTPException
} from 'hono/http-exception'
import db from "../../mongo/db";
import { sign } from "hono/jwt";
import { payload, setHttpOnlyCookie } from "./passwordLogin";
// import { USER } from "../../../@types/types";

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
    }),
    async (c) => {
      // const googleToken = c.get('token')
      // const grantedScopes = c.get('granted-scopes')
      const userGoogle = c.get('user-google')
      //todo googleToken

      if (!userGoogle?.email)
        throw new HTTPException(400)

      const { email, name, id, locale, picture } = userGoogle


      try {
        const existingUser = await db.user.data({ email })

        const token = await sign(payload(existingUser._id.toString(), email), secret)
        setHttpOnlyCookie(c, token)

        return c.json(existingUser)

      } catch (error) { }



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

      const token = await sign(payload(insertedId.toString(), email), secret)
      setHttpOnlyCookie(c, token)

      return c.json(user)

    }
  )