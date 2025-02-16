import { zValidator } from "@hono/zod-validator";
import axios from "axios";
import { HTTPException } from 'hono/http-exception'
import { Hono } from "hono";
import { z } from "zod";
import payPal from "../../api/payPal";
import db from "../mongo/db";
import { ObjectId } from "mongodb";
import { addMonths } from "date-fns";
import { t } from "../app";


export const subscriptions = new Hono()
  .get("/:subscription_id", zValidator("param", z.object({ subscription_id: z.string() })), async (c, next) => {

    const { subscription_id } = c.req.valid("param")

    const { _id, email } = c.get("jwtPayload")

    // const results = await payPal.subscriptionDetails(subscription_id)
    const results = await db.subscription.find({ payPal_subscription_id: subscription_id })


    return c.json(results)
    // await next()
  })

  .put("/create", zValidator("json", z.object({ payPal_plan_id: z.string() })), async (c, next) => {
    const { payPal_plan_id } = c.req.valid("json")

    const { email, _id } = c.get("jwtPayload")

    const { create_time, id: payPal_subscription_id, status, start_time } = await payPal.createSubscription({ email, payPal_plan_id })

    const { upsertedId } = await db.subscription.update({
      payPal_subscription_id,
    }).data({
      create_time,
      user_id: new ObjectId(_id as string),
      payPal_subscription_id,
      payPal_plan_id,
      start_date: start_time,
      status,
    })
    // await db.user.update(_id).set({ subscription_id: upsertedId })


    return c.json({ id: payPal_subscription_id }, 201)
    // await next()
  })

  .post("/revise", zValidator("json", z.object({ subscription_id: z.string(), new_plan_id: z.string() })), async (c, next) => {
    const { subscription_id, new_plan_id } = c.req.valid("json")

    // const { _id, email } = c.get("jwtPayload")

    const { payPal_plan_id } = await db.subscription.find({ payPal_subscription_id: subscription_id })

    if (payPal_plan_id === new_plan_id)
      throw new HTTPException(400, { message: t("subscription.alreadySubscriberToPlan","you are already subscriber to this plan! choose another subscription plan " )})

    const reviseSubscription = await payPal.reviseSubscription(subscription_id, new_plan_id)
    console.log("🚀 ~ .post ~ reviseSubscription:", reviseSubscription)


    return c.json({ new_plan_id, subscription_id }, 201)
    // await next()
  })

  .post("/payPalHooks", async (c) => {

    const payload = await c.req.text();

    const { resource, event_type } = JSON.parse(payload);

    console.log('Received PayPal webhook event:', { resource, event_type });



    switch (event_type) {
      // case 'BILLING.SUBSCRIPTION.CANCELLED':
      //   await db.subscription.update({ payPal_subscription_id: resource.id, user_id: resource.custom_id, }).data({
      //     status: "CANCELLED",
      //     create_time: resource.create_time,
      //     payPal_subscription_id: resource.billing_agreement_id,
      //     cancel_time: new Date().toISOString(),
      //     start_time: resource.start_time,
      //     next_billing_time: null,
      //   })
      //   break;

      case 'PAYMENT.SALE.COMPLETED':

        const { next_billing_time, start_time, id, status, custom_id } = await payPal.subscriptionDetails(resource.billing_agreement_id)
        if (custom_id === "subscriptionPayment")
          await db.subscription.update({ payPal_subscription_id: resource.billing_agreement_id, }).data({
            status,
            // monthly_period: new Date().toLocaleString('default', { month: "long", year: "numeric" }),
            expiration_date: addMonths(new Date(), 1).toISOString(),
            next_billing_time,
          });
        else console.error('custom_id error', custom_id)
        break;
      default:
        console.log(`Unhandled event type: ${event_type}`);
        break;
    }

    // Return a response to acknowledge receipt of the webhook
    return c.json({ status: 'success' });
  })







