import { zValidator } from "@hono/zod-validator";
import axios from "axios";
import { HTTPException } from 'hono/http-exception'
import { Hono } from "hono";
import { z } from "zod";
import payPal from "../../api/payPal";
import db from "../mongo/db";
import { ObjectId } from "mongodb";


export const subscriptions = new Hono()
  .get("/subscription/:subscription_id", zValidator("param", z.object({ subscription_id: z.string() })), async (c, next) => {

    const { subscription_id } = c.req.valid("param")

    const { _id, email } = c.get("jwtPayload")

    // const results = await payPal.subscriptionDetails(subscription_id)
    const results = await db.subscription.find({ payPal_subscription_id: subscription_id })


    return c.json(results)
    // await next()
  })

  .post("/create", zValidator("json", z.object({ plan_id: z.string() })), async (c, next) => {
    const { plan_id } = c.req.valid("json")

    const { _id, email } = c.get("jwtPayload")

    const subscription = await payPal.createSubscription({ _id, email, plan_id })
    console.log("🚀 ~ .post ~ subscription:", subscription)

    // await db.subscription.update({
    //   payPal_subscription_id: subscription.payPal_subscription_id,
    // }).data(subscription)


    return c.json({ id: subscription.payPal_subscription_id }, 201)
    // await next()
  })

  .post("/revise", zValidator("json", z.object({ subscription_id: z.string(), new_plan_id: z.string() })), async (c, next) => {
    const { subscription_id, new_plan_id } = c.req.valid("json")

    // const { _id, email } = c.get("jwtPayload")

    const { plan_id } = await db.subscription.find({ payPal_subscription_id: subscription_id })

    if (plan_id === new_plan_id)
      throw new HTTPException(400, { message: "you are already subscriber to this plan! choose another plan " })

    const reviseSubscription = await payPal.reviseSubscription(subscription_id, new_plan_id)
    console.log("🚀 ~ .post ~ reviseSubscription:", reviseSubscription)

    // db.subscription.update({
    //   payPal_subscription_id: subscription_id,
    // }).data({
    //   plan_id: new_plan_id,
    // })


    return c.json({ new_plan_id, subscription_id }, 201)
    // await next()
  })

  .post("/payPalHooks", async (c) => {

    // Get the raw body of the request
    const payload = await c.req.text();

    // Parse the incoming JSON payload
    const { resource, event_type } = JSON.parse(payload);

    // Log the received event for debugging
    console.log('Received PayPal webhook event:', { resource, event_type });

    // Handle different webhook events based on the event_type
    switch (event_type) {
      case 'BILLING.SUBSCRIPTION.CANCELLED':
        // const subscriptionDetails = await payPal.subscriptionDetails(resource.billing_agreement_id)

        await db.subscription.update({ payPal_subscription_id: resource.id, user_id: resource.custom_id, }).data({
          status: "CANCELLED",
          create_time: resource.create_time,
          payPal_subscription_id: resource.billing_agreement_id,
          user_id: new ObjectId(resource.custom_id as string),
          cancel_time: new Date().toISOString(),
          start_time: resource.start_time,
          next_billing_time: null,
        })
        break;

      case 'PAYMENT.SALE.COMPLETED':
        const { next_billing_time, start_time, id } = await payPal.subscriptionDetails(resource.billing_agreement_id)
        await db.subscription.update({ payPal_subscription_id: resource.billing_agreement_id, }).data({
          status: "ACTIVE",
          payPal_subscription_id: resource.billing_agreement_id,
          user_id: new ObjectId(resource.custom_id as string),
          start_time,
          next_billing_time,
        })
        break;
      default:
        console.log(`Unhandled event type: ${event_type}`);
        break;
    }

    // Return a response to acknowledge receipt of the webhook
    return c.json({ status: 'success' });
  })







