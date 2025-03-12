import { zValidator } from "@hono/zod-validator";
// import axios from "axios";
import { HTTPException } from 'hono/http-exception'
import { Hono } from "hono";
import { z } from "zod";
import payPal from "../../api/payPal";
import db from "../mongo/db";
import { ObjectId } from "mongodb";
// import { addMonths } from "date-fns";
import { t } from "../app";
import context from "../context";
import Mail from "../../api/NodeMailer";


export const subscriptions = new Hono<context>()
  .get("/user_subscription", async (c) => {
    const { _id } = c.get("jwtPayload")
    const subscription = await db.subscription.find({ user_id: _id })
    return c.json(subscription)
  })
  .get("/:subscription_id", zValidator("param", z.object({ subscription_id: z.string() })), async (c) => {

    const { subscription_id } = c.req.valid("param")

    const subscription = await db.subscription.find({ payPal_subscription_id: subscription_id })


    return c.json(subscription)
    // await next()
  })

  .put("/create", zValidator("json", z.object({ payPal_plan_id: z.string() })), async (c) => {
    const { payPal_plan_id } = c.req.valid("json")

    const { email, _id } = c.get("jwtPayload")

    const { create_time, id: payPal_subscription_id, status, start_time } = await payPal.subscription.create({ email, payPal_plan_id })

    // console.log("🚀 ~ .put ~ payPal_subscription_id:", payPal_subscription_id)
    const insertedId = await db.subscription.add({
      create_time,
      user_id: new ObjectId(_id as string),
      payPal_subscription_id,
      payPal_plan_id,
      start_date: start_time,
      status,
    })

    Mail.subscriptions(insertedId, "created")

    return c.json({ payPal_subscription_id })
    // await next()
  })

  .post("/revise", zValidator("json", z.object({ subscription_id: z.string(), new_plan_id: z.string() })), async (c) => {
    const { subscription_id, new_plan_id } = c.req.valid("json")

    // const { _id, email } = c.get("jwtPayload")

    const { payPal_plan_id } = await db.subscription.find({ payPal_subscription_id: subscription_id })

    if (payPal_plan_id === new_plan_id)
      throw new HTTPException(400, { message: t("subscription.alreadySubscriberToPlan", "you are already subscriber to this plan! choose another subscription plan ") })

    const reviseSubscription = await payPal.subscription.revise(subscription_id, new_plan_id)
    console.log("🚀 ~ .post ~ reviseSubscription:", reviseSubscription)

    Mail.subscriptions(subscription_id, "revised")



    return c.json({ new_plan_id, subscription_id }, 201)
    // await next()
  })

  .post("/reactivate", zValidator("json", z.object({ subscription_id: z.string() })), async (c) => {


    const { subscription_id } = c.req.valid("json")

    await payPal.subscription.reactivate(subscription_id)

    // await db.subscription.update({ payPal_subscription_id: subscription_id }).data({
    //   status: "ACTIVE",
    //   activation_date: new Date().toISOString()
    // })

    // return c.json({
    //   ...subscription,
    //   status: "ACTIVE",
    //   activation_date: new Date().toISOString()
    // })

    Mail.subscriptions(subscription_id, "reactivated")


    return c.json({})

  })

  .patch("/pause", zValidator("json", z.object({ subscription_id: z.string() })), async (c) => {


    const { subscription_id } = c.req.valid("json")


    await payPal.subscription.pause(subscription_id)


    // await db.subscription.update({ payPal_subscription_id: subscription.payPal_subscription_id }).data({
    //   status: "SUSPENDED",
    //   suspension_date: new Date().toISOString()
    // })

    // return c.json({
    //   ...subscription,
    //   status: "SUSPENDED",
    //   suspension_date: new Date().toISOString()
    // })

    Mail.subscriptions(subscription_id, "suspended")


    return c.json({})

  })







