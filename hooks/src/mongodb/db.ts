import { object, z } from "zod";
import { connect, mongoDbClient, connectReturnType } from "./connexions";


import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";

import { SUBSCRIPTION } from "../../../@types/types";
// import { userClientSchema, userResults } from "../../schema/user";
// import { collections as c } from "../app";
//
// let c: connectReturnType
// const collation = {
//   locale: 'ar',
//   strength: 2,
//   alternate: 'shifted',
//   maxVariable: 'punct',
// }


let c: connectReturnType;


export default {
  connectToGamesDB: async () => {
    // if (c) return;

    try {
      c = await connect(mongoDbClient)

      // console.log('c', c)

    } catch (error: any) {
      console.log('unable to connect to database', error?.message)
      new HTTPException(500)
    }
  },
  subscription: {
    find: async ({ user_id, payPal_subscription_id }: { user_id?: string, payPal_subscription_id?: string }) => {
      const results = await c.subscriptions
        .find(payPal_subscription_id ? { payPal_subscription_id } : { user_id: new ObjectId(user_id) })
        .project<SUBSCRIPTION["results"]>({
          cancel_time: 0,
          create_time: 0,
          user_id: 0
        })
        .toArray()
      if (!results?.length) {
        // console.count("no subscription were found")
        throw new HTTPException(404)
      }
      return results[0]
    },
    update: ({ _id, payPal_subscription_id, user_id }: { user_id?: string, _id?: string, payPal_subscription_id?: string }) => {
      let filter = _id
        ? { _id: new ObjectId(_id) }
        : user_id
          ? { user_id: new ObjectId(user_id) }
          : { payPal_subscription_id }

      const updateFn = async (update: object) => {
        const { acknowledged, modifiedCount, matchedCount, upsertedId } = await c.subscriptions.updateOne(
          filter,
          update,
          { upsert: true }
        )
        if (!acknowledged) {
          console.count("operation not acknowledged")
          throw new HTTPException(500)
        }
        if (!matchedCount) {
          console.count("there is no data available")
          throw new HTTPException(404)
        }
        if (matchedCount > 1) {
          console.count("there are more than one account")
          throw new HTTPException(500)
        }
        return { upsertedId }
      }
      const data = async (v: Partial<SUBSCRIPTION["storedData"]>) => updateFn({ $set: v })


      return {
        data,
      }
    },
  },
  logs: {
    store: async (data: any) => {
      await c.logs.insertOne(data)
    }
  }
}