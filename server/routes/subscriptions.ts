import { zValidator } from "@hono/zod-validator";
import axios from "axios";
import { HTTPException } from 'hono/http-exception'
import { Hono } from "hono";
import { z } from "zod";
import payPal from "../../api/payPal";
import db from "../mongo/db";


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

    db.subscription.update({
      ...subscription,
    })


    return c.json({ id: subscription.payPal_subscription_id }, 201)
    // await next()
  })

  .post("/revise", zValidator("json", z.object({ subscription_id: z.string(), new_plan_id: z.string() })), async (c, next) => {
    const { subscription_id, new_plan_id } = c.req.valid("json")

    // const { _id, email } = c.get("jwtPayload")

    const { plan_id } = await db.subscription.find({ payPal_subscription_id: subscription_id })

    if(plan_id === new_plan_id)
      throw new HTTPException(400,{message:"you are already subscriber to this plan! choose another plan "})

    const newSubscription = await payPal.reviseSubscription(subscription_id, new_plan_id)

    db.subscription.update({
      payPal_subscription_id: subscription_id,
    }).data({
      plan_id: newSubscription.plan_id,

    })


    return c.json({ newSubscription }, 201)
    // await next()
  })







