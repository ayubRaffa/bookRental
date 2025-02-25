import { createFactory, createMiddleware } from 'hono/factory'
import context from '../context'
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db'
import { causes } from '../../utils/constants'
import { t } from '../app'

export const subscriber = createMiddleware<context>(async (c, next) => {
  const { _id } = c.get("jwtPayload")

  const subscription = await db.subscription.find({ user_id: _id })
  if (subscription.status === "ACTIVE") {
    const user = await db.user.get({ _id }, ["addresses", "phoneNum"])
    if (!user.addresses?.list?.length)
      throw new HTTPException(400, { message: t("user.noAddress", "no address provided"), cause: causes.no_address });
    if (!user.phoneNum)
      throw new HTTPException(400, { message: t("user.noPhoneNumber", "no phone number provided"), cause: causes.no_phone_number });


    c.set("subscription", subscription)
    return await next();
  }
  if (subscription.status === "SUSPENDED") {
    //todo
  }

  // if (subscription.status === "CANCELLED")
  // throw new HTTPException(403, { message: "subscription CANCELLED" });

  throw new HTTPException(403, { message: t("noActiveSubscription", "no active subscription"), cause: causes.subscription_inactive });

})