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
  // user: {
  //   get: async <T extends (keyof USER["storedData"]), D extends T[]>({ _id, email }: { _id?: string, email?: string }, project: D, shouldShouldNot: "shouldExist" | "shouldNotExist" = "shouldExist") => {
  //     const projectValue: Partial<Record<T, 1>> = {}
  //     project.forEach(e => { projectValue[e] = 1 })

  //     const [user] = await c.Users
  //       .find(_id ? { "_id": new ObjectId(_id) } : { email })
  //       .project<USER["storedData"]>(projectValue)
  //       .toArray()

  //     if (shouldShouldNot === "shouldNotExist" && user)
  //       throw new HTTPException(400, { message: t("signUp.emailAlreadyExist", "email Already Exist") })

  //     if (shouldShouldNot === "shouldExist" && !user)
  //       throw new HTTPException(400, { message: t("account", "account does not exist"), cause: causes.not_sign_up })


  //     // if (!result) throw new HTTPException(404, { message: t("user.cantFindAccount", "user not found"), cause: causes.not_sign_up })
  //     return user

  //   },
  //   // find: async ({ _id, email }: { _id?: string, email?: string }) => {
  //   //   const results = await c.Users.aggregate<USER["results"]>([
  //   //     {
  //   //       $match: _id ? {
  //   //         "_id": new ObjectId(_id)
  //   //       } : {
  //   //         email
  //   //       }
  //   //     },
  //   //     {
  //   //       $lookup: {
  //   //         from: c.subscriptions.collectionName,
  //   //         localField: "_id",
  //   //         foreignField: "user_id",
  //   //         as: "subscription",
  //   //         pipeline: [
  //   //           {
  //   //             $project: {
  //   //               cancel_time: 0,
  //   //               create_time: 0,
  //   //             }
  //   //           },
  //   //         ],
  //   //       },
  //   //     },
  //   //     {
  //   //       $unwind:
  //   //       {
  //   //         path: "$subscription",
  //   //         preserveNullAndEmptyArrays: true
  //   //       }
  //   //     },
  //   //     {
  //   //       $lookup: {
  //   //         from: c.Rentals.collectionName,
  //   //         localField: "_id",
  //   //         foreignField: "reader_id",
  //   //         as: "rental_history",
  //   //         pipeline: [
  //   //           {
  //   //             $project: {
  //   //               "subscription_period": 0, deliveryNote: 0
  //   //             }
  //   //           },
  //   //         ],
  //   //       }
  //   //     },
  //   //     {
  //   //       $lookup: {
  //   //         from: c.waitingList.collectionName,
  //   //         localField: "_id",
  //   //         foreignField: "reader_id",
  //   //         as: "waitingList",
  //   //         pipeline: [
  //   //           {
  //   //             $project: {
  //   //               "reader_id": 0
  //   //             }
  //   //           },
  //   //         ],
  //   //       }
  //   //     },
  //   //     {
  //   //       $project: {
  //   //         hashedPassword: 0,
  //   //         validation: 0,
  //   //         trust_Level: 0
  //   //       }
  //   //     }
  //   //   ]).toArray()


  //   //   if (!results?.length) throw new HTTPException(404, { message: t("user.cantFindAccount", "user not found"), cause: causes.not_sign_up })
  //   //   console.log('parsing userClient')
  //   //   userResults.array().parse(results)
  //   //   console.log('parsing end')
  //   //   return results[0]
  //   // },
  //   Exists: async (email: string, shouldShouldNot: "shouldExist" | "shouldNotExist") => {
  //     const [user] = await c.Users
  //       .find({ email })
  //       .project<Pick<USER["storedData"], "hashedPassword" | "_id">>({ _id: 1, hashedPassword: 1 })
  //       .toArray()
  //     if (shouldShouldNot === "shouldExist" && !user)
  //       throw new HTTPException(400, { message: "account does not exist", cause: causes.not_sign_up })

  //     if (shouldShouldNot === "shouldNotExist" && user)
  //       throw new HTTPException(400, { message: "email Already Exist" })
  //     return user
  //   },
  //   add: async (newUser: USER["storedData"]) => {
  //     const { insertedId } = await c.Users.insertOne(newUser)
  //     if (!insertedId) throw new HTTPException(500)
  //     return insertedId
  //   },
  //   update: ({ email, _id, address_id, rental_book_id }: { rental_book_id?: string, email?: string, _id?: string, address_id?: string }) => {
  //     let filter: any = _id
  //       ? { _id: new ObjectId(_id) }
  //       : { email }
  //     if (address_id) filter = { ...filter, "addresses.list.id": address_id }
  //     if (rental_book_id) filter = { ...filter, "rental_history": rental_book_id }

  //     const updateFn = async (update: object) => {
  //       const { acknowledged, modifiedCount, matchedCount, upsertedId } = await c.Users.updateOne(
  //         filter,
  //         update,
  //       )
  //       if (!acknowledged) throw new HTTPException(500, { message: t("user.operationNotAcknowledged", "operation not acknowledged") })
  //       if (!matchedCount) throw new HTTPException(404, { message: t("noData", "there is no data available") })
  //       if (matchedCount > 1) {
  //         console.count("there are more than one account")
  //         throw new HTTPException(500)
  //       }
  //       if (!modifiedCount) {
  //         return { modified: false }
  //       }
  //       return { upsertedId, modified: !upsertedId }
  //     }

  //     const set = async (v: USER["update"]) => updateFn({ $set: v })
  //     const address = {
  //       async add(v: USER["storedData"]["addresses"]["list"][number], active: boolean) {
  //         const [user] = await c.Users.find(filter).project<{ size: number }>({
  //           "size": { $size: "$addresses.list" },
  //         }).toArray()
  //         if (user.size > 5)
  //           throw new HTTPException(400, { message: t("user.maxAddresses", "max addresses reached, delete invalid addresses or update it"), cause: causes.no_address })
  //         updateFn({ $addToSet: { "addresses.list": v } })
  //         if (active)
  //           updateFn({ $set: { "addresses.active_address": v.id } })
  //       },
  //       async update(v: Partial<USER["storedData"]["addresses"]["list"][number]>, active_Address_id?: string) {
  //         if (v.unit)
  //           updateFn({ $set: { "addresses.list.$.unit": v.unit } });
  //         if (v.street1)
  //           updateFn({ $set: { "addresses.list.$.street1": v.street1 } });

  //         if (active_Address_id)
  //           updateFn({ $set: { "addresses.active_address": active_Address_id } })
  //       },
  //       async delete(id: string, active?: boolean) {
  //         updateFn({
  //           $pull: {
  //             "addresses.list": { id },
  //           }
  //         })
  //         // if (active)
  //         //   updateFn({ $set: { "addresses.active_address": active_Address_id } })

  //       }

  //     }
  //     const rentalHistory = {
  //       async add(v: USER["storedData"]["rental_history"][number]) {
  //         updateFn({ $addToSet: { "rental_history": v } })
  //       },
  //       async update(v: Partial<USER["storedData"]["rental_history"][number]>) {
  //         if (v.status)
  //           updateFn({ $set: { "rental_history.$.status": v.status } });
  //         if (v.copy_id)
  //           updateFn({ $set: { "rental_history.$.copy_id": v.copy_id } });

  //       },
  //     },
  //       bookMarks = {
  //         saveBook: async (_id: string) => updateFn({ $addToSet: { bookMarks: _id } }),
  //         removeBook: async (_id: string) => updateFn({ $pull: { bookMarks: _id } })
  //       }

  //     return {
  //       set,
  //       address,
  //       rentalHistory,
  //       bookMarks
  //     }
  //   },

  // },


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
        console.count("no subscription were found")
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