import { zValidator } from "@hono/zod-validator";
import axios from "axios";
import { HTTPException } from 'hono/http-exception'
import { Hono } from "hono";
import { z } from "zod";
import payPal from "../../api/payPal";
import db from "../mongo/db";


export const subscriptions = new Hono()

  .post("/create", zValidator("json", z.object({ plan_id: z.string() })), async (c, next) => {
    const { plan_id } = c.req.valid("json")

    const { _id, email } = c.get("jwtPayload")

    const id = await payPal.createSubscription({ _id, email, plan_id })


    console.log('id', id)
    return c.json({ id }, 201)
    // await next()
  })



  .get("/subscription/:subscription_id", zValidator("param", z.object({ subscription_id: z.string() })), async (c, next) => {

    const { subscription_id } = c.req.valid("param")

    const { _id, email } = c.get("jwtPayload")

    // const results = await payPal.subscriptionDetails(subscription_id)
    const results = await db.subscription.find(_id)


    return c.json(results)
    // await next()
  })




