import { createFactory, createMiddleware } from 'hono/factory'
import context from '../context'
import {
  HTTPException
} from 'hono/http-exception'
import db from '../mongo/db'
import { causes } from '../../utils/constants'
import { t } from '../app'
import { SUBSCRIPTION } from '../../@types/types'
import { isPast } from 'date-fns'
import Mail from '../../api/NodeMailer'

export const subscriber = createMiddleware<context>(async (c, next) => {
  const { _id } = c.get("jwtPayload")



  const subscription = await updateUserSubscriptionStatus(await db.subscription.find({ user_id: _id }))

  console.log("🚀 ~ subscriber ~ subscription:", subscription)

  if (subscription.status === "ACTIVE") {
    const user = await db.user.get({ _id }, ["addresses", "phoneNum"])
    if (!user.addresses?.list?.length)
      throw new HTTPException(400, { message: t("user.noAddress", "no address provided"), cause: causes.no_address });
    if (!user.phoneNum)
      throw new HTTPException(400, { message: t("user.noPhoneNumber", "no phone number provided"), cause: causes.no_phone_number });


    c.set("subscription", subscription)
    return await next();
  }
  if (subscription.status === "SUSPENDED")
    throw new HTTPException(401, { message: t("//todo", "your subscription is suspended! please renew your subscription to continue reading"), cause: causes.subscription_inactive })

  if (subscription.status === "EXPIRED")
    throw new HTTPException(401, { message: t("//todo", "your subscription has expired! To keep enjoying yor favorite books, please renew or choose a new plan. "), cause: causes.subscription_inactive })


  throw new HTTPException(403, { message: t("noActiveSubscription", "no active subscription"), cause: causes.subscription_inactive });

})

async function updateUserSubscriptionStatus(subscription: SUBSCRIPTION["results"]) {
  if (isPast(new Date(subscription.expiration_date))) {
    const c = await db.subscription.update({ _id: subscription._id }).data({
      status: "EXPIRED",
      update_time: new Date().toISOString()
    })
    Mail.subscriptions(subscription.payPal_subscription_id, "expired")

    return {
      ...subscription,
      status: "EXPIRED" as SUBSCRIPTION["results"]["status"],
      update_time: new Date().toISOString()
    }
  }
  return subscription

}