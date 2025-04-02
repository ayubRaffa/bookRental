import { object, z } from "zod";
import { connect, mongoDbClient, connectReturnType } from "./connexions";


import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";
import { ArticleBooksSchema, BookFullDetailsSchema, ContributorFullDetailsSchema } from "../../schema/dbResults";
import { InputRegex } from "../../utils/utils";
import { BOOK, CONTRIBUTOR, COPIES, PARAMS, RENTALS, SEARCH_RESULTS, SERIES, SUBSCRIPTION, USER } from "../../@types/types";
// import { userClientSchema, userResults } from "../../schema/user";
import { password } from "bun";
import { collections as c, t } from "../app";
import { causes } from "../../utils/constants";
import { UserRental_agent } from "../../schema/user";
// import { UserRental_agent } from "../../schema/rentals";

// let c: connectReturnType
// const collation = {
//   locale: 'ar',
//   strength: 2,
//   alternate: 'shifted',
//   maxVariable: 'punct',
// }

//todo
const isCopyAvailable = { $cond: [{ $eq: ["$AvailableCopies", []] }, false, true] }
const projects = {
  BookArticle: {
    isCopyAvailable,
    numTimeRented: 1,
    addedDate: 1,
    details: {
      title: 1,
      numPages: 1,
      subGenres: 1,
      primaryGenres: 1,
      publicationTime: 1,
      imageUrl: 1,
      inLanguage: 1,
      secondaryContributors: 1,
      primaryContributor: 1,
      reviewsCount: 1,
      contributors: 1,
      work: {
        statsRating: {
          averageRating: 1,
          ratingsCount: 1
        }
      }
    }
  },
}


export default {
  connectToGamesDB: async (saveCollectionsConnexion: Function) => {
    if (c) return;

    try {
      saveCollectionsConnexion(await connect(mongoDbClient))
      console.count("connected");
      // c.Books.dropIndexes()
      const { Books, Contributors, Series } = c as connectReturnType

      Books.createIndex(
        { 'details.title': 'text', "work.originalTitle": "text" },
        { name: 'title' },
      );
      Contributors.createIndex({
        "name": 'text'
      })
      Series.createIndex({
        'title': "text"
      })


    } catch (error: any) {
      console.log('unable to connect to database', error?.message)
      new HTTPException(500)
    }
  },
  resources: {
    getGenres: async () => {
      // const result = await c.Books.distinct('details.subGenres',/*  { 'details.genres': { $ne: null } }, */)
      const [result] = await c.genres.find<{ genres: string[] }>({},/*  { 'details.genres': { $ne: null } }, */).toArray()

      if (!result) throw new HTTPException(500)
      return result.genres
    },
    getAllFormats: async () => {
      const result = await c.Books.distinct('details.format',/*  { 'details.genres': { $ne: null } }, *//*  { collation } */)
      if (!result?.length) throw new HTTPException(500)
      return result.sort()
    },
    filter: async (query: PARAMS["filtersQuery"], limit = 10) => {
      let { copyCondition, format, inLang, isCopyAvailable, primaryGenres, sortBy, subGenres, value_level, PageNum = 1, numPages } = query
      const skip = (limit) * (PageNum - 1)
      const sortBPipeline =
        sortBy === "most-reviewed"
          ? { "details.reviewsCount": -1 }
          : sortBy === "rating"
            ? { "details.work.statsRating.averageRating": -1 }
            : sortBy === "most-read"
              ? { "numTimeRented": -1 }
              : sortBy === "book-pages"
                ? { "details.numPages": -1 }
                : { "addedDate": 1 }

      const numberOfPages = numPages && (numPages <= 100
        ? { $lte: numPages }
        : numPages === 500
          ? { $gte: 100, $lt: 500 }
          : { $gte: 1000 })

      //todo copy condition filter

      const results = await c.Books.aggregate<BOOK["article"]>([
        {
          ...(copyCondition?.length
            ? {
              $lookup: {
                from: c.BookCopies.collectionName,
                localField: "_id",
                foreignField: "book_id",
                as: "copiesCondition",
                pipeline: [
                  {
                    $project: {
                      _id: 0,
                      condition: 1,
                    },
                  },
                ],
              },
            }
            : {
              $addFields: { copiesCondition: undefined },
            }),
        },
        {
          $lookup: {
            from: c.BookCopies.collectionName,
            localField: "_id",
            foreignField: "book_id",
            as: "AvailableCopies",
            pipeline: [
              {
                $match: {
                  status: "available"
                }
              },
            ],
          },
        },
        {
          $match: {
            ...(format?.length && {
              "details.format": { $all: format }
            }),
            ...(copyCondition?.length && {
              copiesCondition: { $elemMatch: { condition: { $in: copyCondition } } }
            }),
            ...(inLang?.length && {
              "details.inLanguage": { $in: inLang }
            }),
            ...(primaryGenres?.length && {
              "details.primaryGenres": { $all: primaryGenres }
            }),
            ...(subGenres?.length && {
              "details.subGenres": { $all: subGenres }
            }),
            ...(numberOfPages && {
              "details.numPages": numberOfPages
            }),
            ...(isCopyAvailable && {
              AvailableCopies: { $ne: [] }
            })
          }
        },
        {
          $project: projects.BookArticle
        },
        {
          $sort: sortBPipeline
        },
        {
          $skip: skip
        },
        {
          $limit: limit + 1
        }
      ]).toArray()

      ArticleBooksSchema.array().parse(results)
      if (results.length === 0) throw new HTTPException(404, { message: t("resource.noMatch", "no match was found, try removing some filters") })

      const remains = !!(results.length > limit)
      if (remains) { results.length = limit; }
      return { results, remains }


    },
    getBookDetails: async (id: string) => {

      const result = await c.Books.aggregate<BOOK["fullDetails"]>([
        {
          $match: { _id: new ObjectId(id) }
        },
        {
          $lookup: {
            from: c.BookCopies.collectionName,
            localField: "_id",
            foreignField: "book_id",
            as: "AvailableCopies",
            pipeline: [
              {
                $match: {
                  status: "available"
                }
              },
            ],
          },
        },
        {
          $addFields: {
            "isCopyAvailable": { $cond: [{ $eq: ["$AvailableCopies", []] }, false, true] }
          }
        },
        {
          $lookup: {
            from: c.Series.collectionName,
            localField: "details.bookSeries.series_id",
            foreignField: "_id",
            as: "series",
            pipeline: [{
              $project: { title: 1, worksLength: { $size: "$works" } }
            }]
          },
        },
        { "$unwind": "$details.contributors" },
        {
          $lookup: {
            from: "Contributor",
            localField: "details.contributors._id",
            foreignField: "_id",
            as: "con",
          },
        },
        // {
        //   $unwind: "$azer",
        // },
        {
          $group: {
            _id: "$_id",
            book: { $first: "$$ROOT" },
            contributors: {
              $push: {
                details: "$con",
                role: "$details.contributors.role",
              },
            },
          },
        },

        {
          $project: {
            "book.details.contributors": 0,
            "book.AvailableCopies": 0,
            "book.con": 0,
          }
        }
      ]).toArray()

      if (result.length === 0) throw new HTTPException(404, { message: "the game is not added yet or it is no longer available" })
      console.log("parsing BookFullDetailsSchema.array().parse(result)")
      BookFullDetailsSchema.array().parse(result)

      return result[0]
    },
    getBooksFromIds: async (ids: string[]) => {
      let obj_ids = ids.map(function (id) { return new ObjectId(id); });
      const results = await c.Books.find({ _id: { $in: obj_ids } }).project<BOOK["article"]>(projects.BookArticle).toArray()
      return results
    },
    getBookInfo: async <T extends (keyof BOOK["storedData"]["details"])>(_id: string, project: T[]) => {
      const projectValue: Record<any, 1> = {}
      project.forEach(e => { projectValue["details." + e] = 1 })
      const [result] = await c.Books.find(
        { "_id": new ObjectId(_id) }
      ).project<{ details: BOOK["storedData"]["details"] }>(projectValue).toArray()
      // if (!result) throw new HTTPException(404, { message: "user not found" })
      return result

    },
    getContributorDetails: async (id: string) => {
      const _id = new ObjectId(id)
      const results = await c.Contributors.aggregate<CONTRIBUTOR["fullDetails"]>([
        {
          $match: {
            _id
          }
        },
        {
          $lookup: {
            from: c.Books.collectionName,
            pipeline: [
              {
                $match: {
                  "details.contributors": {
                    $elemMatch: { _id },
                  },
                },
              },
              {
                $project: projects.BookArticle
              },
            ],
            as: "booksContributed",
          },
        },
      ]).toArray()
      if (!results.length) throw new HTTPException(404)

      console.log("parsing ContributorSchema.array().parse(results)")
      ContributorFullDetailsSchema.array().parse(results)

      return results[0]
    },
    getSeriesDetails: async (id: string) => {
      const results = await c.Series.aggregate<SERIES["fullDetails"]>([
        {
          $match: {
            "_id": new ObjectId(id)
          }
        },
        {
          $lookup: {
            from: c.Books.collectionName,
            localField: "_id",
            foreignField: "details.bookSeries.series_id",
            as: "books",
            pipeline: [
              {
                $project: {
                  ...projects.BookArticle,
                  "details.legacyId": 1,
                  "details.bookSeries.position": 1,
                }
              },
            ],
          },
        },
      ]).toArray()


      // const results = await c.Contributors.find<contributorResults>({
      //   "_id": new ObjectId(id)
      // }).toArray()

      if (!results.length) throw new HTTPException(404)

      // console.log("parsing seriesFullDetailSchema.array().parse(results)")
      // seriesFullDetailSchema.array().parse(results)

      return results[0]
    },
    search: async (query: PARAMS["searchQuery"], limit = 10) => {
      const { PageNum, string } = query
      const skip = (limit + 1) * (PageNum - 1)


      const results = await c.Books.aggregate<SEARCH_RESULTS["articleSearch"]>([
        { $match: { $text: { $search: string } } },
        { $addFields: { searchType: "book" } },
        {
          $project: {
            ...projects.BookArticle,
            score: { $meta: "textScore" },
            searchType: 1,
          },
        },
        {
          $unionWith: {
            coll: c.Contributors.collectionName,
            pipeline: [
              { $match: { $text: { $search: string } } },
              { $addFields: { searchType: "contributor" } },
              {
                $project: {
                  name: 1,
                  profileImageUrl: 1,
                  legacyId: 1,
                  webUrl: 1,
                  searchType: 1,
                  score: { $meta: "textScore" },

                },
              },
            ],
          },
        },
        {
          $unionWith: {
            coll: c.Series.collectionName,
            pipeline: [
              { $match: { $text: { $search: string } } },
              {
                $addFields: {
                  searchType: "series",
                  score: { $meta: "textScore" },
                },
              },
            ],
          },
        },
        { $sort: { score: { $meta: 'textScore' } } },
        { $skip: skip },
        { $limit: 10 },
        { $project: { score: 0 } },
      ]).toArray()
      console.log('parsing ArticleSearchSchema')
      // ArticleSearchSchema.array().parse(results)
      console.log('parsed')


      if (results.length === 0) throw new HTTPException(404)



      const remains = !!(results.length > limit)
      if (remains) { results.length = limit; }
      return { results, remains }

    },
    fastSearch: async (string: string) => {

      const results = await c.Books.aggregate<SEARCH_RESULTS["fastSearch"]>([
        { $match: { $text: { $search: string } } },
        { $addFields: { searchType: "book" } },
        {
          $project: {
            //todo
            // isCopyAvailable,
            details: {
              title: 1,
              imageUrl: 1,
            },
            score: { $meta: "textScore" },
            searchType: 1,
          },
        },
        {
          $unionWith: {
            coll: c.Contributors.collectionName,
            pipeline: [
              { $match: { $text: { $search: string } } },
              { $addFields: { searchType: "contributors" } },
              {
                $project: {
                  name: 1,
                  profileImageUrl: 1,
                  searchType: 1,
                  legacyId: 1,
                  score: { $meta: "textScore" },

                },
              },
            ],
          },
        },
        {
          $unionWith: {
            coll: c.Series.collectionName,
            pipeline: [
              { $match: { $text: { $search: string } } },
              {
                $addFields: {
                  searchType: "series",
                },
              },
              {
                $project: {
                  title: 1,
                  worksCount: { $size: "$works" },
                  searchType: 1,
                  score: { $meta: "textScore" },
                }
              }
            ],
          },
        },
        { $sort: { score: { $meta: 'textScore' } } },
        { $limit: 10 },
        { $project: { score: 0 } },
        // { $collation: collation }
      ]).toArray()

      // FastSearchSchema.array().parse(results)


      if (results.length === 0) throw new HTTPException(404)

      return results

    },
    similarBooks: async ({ _id }: { _id?: string }) => {

      const results = await c.Books.aggregate<BOOK["article"]>([
        {
          $match: {
            _id: new ObjectId(_id),
          },
        },
        {
          $lookup: {
            from: c.Books.collectionName,
            let: {
              subGenres: "$details.subGenres",
              contributors_id: "$details.contributors._id",
              series: "$details.bookSeries.series_id",
            },
            as: "similarBooks",
            pipeline: [
              {
                $match: {
                  $expr: {
                    $or: [
                      {
                        $gt: [
                          {
                            $size: {
                              $setIntersection: ["$details.subGenres", "$$subGenres"],
                            },
                          },
                          3,
                        ],
                      },
                      {
                        $and: [
                          { $ne: ["$details.bookSeries", null] },
                          { $eq: ["$details.bookSeries.series_id", "$$series"] },
                        ],
                      },

                      {
                        $setIsSubset: [
                          "$details.contributors._id",
                          "$$contributors_id",
                        ],
                      },
                    ],
                  },
                  _id: { $ne: new ObjectId(_id) },
                },
              },
              {
                $project: projects.BookArticle
              },
            ],
          },
        },
        {
          $unwind: "$similarBooks",
        },
        {
          $replaceRoot: {
            newRoot: "$similarBooks",
          },
        },
        {
          $group: {
            _id: { id: "$_id" },
            document: {
              $first: "$$ROOT",
            },
          },
        },
        {
          $replaceRoot: {
            newRoot: "$document",
          },
        },
      ]).toArray()

      if (!results.length) throw new HTTPException(404, { message: t("resource.noSimilarFound", "no similar books were found"), cause: causes.no_resource })

      ArticleBooksSchema.array().parse(results)

      return results
    },
  },
  user: {
    get: async <T extends (keyof USER["storedData"]), D extends T[]>({ _id, email }: { _id?: string, email?: string }, project: D, shouldShouldNot: "shouldExist" | "shouldNotExist" = "shouldExist") => {
      const projectValue: Partial<Record<T, 1>> = {}
      project.forEach(e => { projectValue[e] = 1 })

      const [user] = await c.Users
        .find(_id ? { "_id": new ObjectId(_id) } : { email })
        .project<USER["storedData"]>(projectValue)
        .toArray()

      if (shouldShouldNot === "shouldNotExist" && user)
        throw new HTTPException(400, { message: t("signUp.emailAlreadyExist", "email Already Exist") })

      if (shouldShouldNot === "shouldExist" && !user)
        throw new HTTPException(400, { message: t("signIn.emailNotCorrect", "account does not exist"), cause: causes.not_sign_up })


      // if (!result) throw new HTTPException(404, { message: t("user.cantFindAccount", "user not found"), cause: causes.not_sign_up })
      return user

    },
    data: async ({ _id, email, tempId }: { tempId?: string, _id?: string, email?: string }) => {
      const results = await c.Users.aggregate<USER["results"]>([
        {
          $match: _id ? {
            "_id": new ObjectId(_id)
          } : email ? { email }
            : { tempId }
        },
        {
          $lookup: {
            from: c.subscriptions.collectionName,
            localField: "_id",
            foreignField: "user_id",
            as: "subscription",
            pipeline: [
              {
                $project: {
                  cancel_time: 0,
                  create_time: 0,
                }
              },
            ],
          },
        },
        {
          $unwind:
          {
            path: "$subscription",
            preserveNullAndEmptyArrays: true
          }
        },
        {
          $lookup: {
            from: c.Rentals.collectionName,
            localField: "_id",
            foreignField: "reader_id",
            as: "rental_history",
            pipeline: [
              {
                $project: {
                  "subscription_period": 0, deliveryNote: 0
                }
              },
            ],
          }
        },
        {
          $lookup: {
            from: c.waitingList.collectionName,
            localField: "_id",
            foreignField: "reader_id",
            as: "waitingList",
            pipeline: [
              {
                $project: {
                  "reader_id": 0
                }
              },
            ],
          }
        },
        {
          $project: {
            hashedPassword: 0,
            validation: 0,
            trust_Level: 0,
            tempId: 0,
          }
        }
      ]).toArray()


      if (!results?.length) throw new HTTPException(404, { message: t("user.cantFindAccount", "user not found"), cause: causes.not_sign_up })
      // console.log('parsing userClient')
      // userResults.array().parse(results)
      console.log('parsing end')
      return results[0]
    },
    Exists: async (email: string) => {
      const [user] = await c.Users
        .find({ email })
        .project<Pick<USER["storedData"], "hashedPassword" | "_id">>({ _id: 1 })
        .toArray()

      return !!user
    },
    add: async (newUser: USER["storedData"]) => {
      const { insertedId } = await c.Users.insertOne(newUser)
      if (!insertedId) throw new HTTPException(500)
      return insertedId
    },
    delete: async (_id: string) => {
      const { deletedCount } = await c.Users.deleteOne({ _id: new ObjectId(_id) })
      if (!deletedCount) throw new HTTPException(500)
      return true
    },
    update: ({ email, _id, address_id, rental_book_id, tempId }: { tempId?: string, rental_book_id?: string, email?: string, _id?: string, address_id?: string }) => {
      let filter: any = _id
        ? { _id: new ObjectId(_id) }
        : email
          ? { email }
          : { tempId }
      if (address_id) filter = { ...filter, "addresses.list.id": address_id }
      if (rental_book_id) filter = { ...filter, "rental_history": rental_book_id }

      const updateFn = async (update: object) => {
        const { acknowledged, modifiedCount, matchedCount, upsertedId } = await c.Users.updateOne(
          filter,
          update,
        )
        if (!acknowledged) throw new HTTPException(500, { message: t("user.operationNotAcknowledged", "operation not acknowledged") })
        if (!matchedCount) throw new HTTPException(404, { message: t("noData", "there is no data available") })
        if (matchedCount > 1) {
          console.count("there are more than one account")
          throw new HTTPException(500)
        }
        if (!modifiedCount) {
          return { modified: false }
        }
        return { upsertedId, modified: !upsertedId }
      }

      const set = async (v: USER["update"]) => updateFn({ $set: v })
      const address = {
        async add(v: USER["storedData"]["addresses"]["list"][number], active: boolean) {
          const [user] = await c.Users.find(filter).project<{ size: number }>({
            "size": { $size: "$addresses.list" },
          }).toArray()
          if (user.size > 5)
            throw new HTTPException(400, { message: t("user.maxAddresses", "max addresses reached, delete invalid addresses or update it"), cause: causes.no_address })
          updateFn({ $addToSet: { "addresses.list": v } })
          if (active)
            updateFn({ $set: { "addresses.active_address": v.id } })
        },
        async update(v: Partial<USER["storedData"]["addresses"]["list"][number]>, active_Address_id?: string) {
          if (v.unit)
            updateFn({ $set: { "addresses.list.$.unit": v.unit } });
          if (v.street1)
            updateFn({ $set: { "addresses.list.$.street1": v.street1 } });

          if (active_Address_id)
            updateFn({ $set: { "addresses.active_address": active_Address_id } })
        },
        async delete(id: string, active?: boolean) {
          updateFn({
            $pull: {
              "addresses.list": { id },
            }
          })
          // if (active)
          //   updateFn({ $set: { "addresses.active_address": active_Address_id } })

        }

      }
      const rentalHistory = {
        async add(v: USER["client"]["rental_history"][number]) {
          updateFn({ $addToSet: { "rental_history": v } })
        },
        async update(v: Partial<USER["client"]["rental_history"][number]>) {
          if (v.status)
            updateFn({ $set: { "rental_history.$.status": v.status } });
          if (v.copy_id)
            updateFn({ $set: { "rental_history.$.copy_id": v.copy_id } });

        },
      },
        bookMarks = {
          saveBook: async (_id: string) => updateFn({ $addToSet: { bookMarks: _id } }),
          removeBook: async (_id: string) => updateFn({ $pull: { bookMarks: _id } })
        }

      return {
        set,
        address,
        rentalHistory,
        bookMarks
      }
    },

  },


  subscription: {
    find: async ({ user_id, payPal_subscription_id }: { user_id?: string, payPal_subscription_id?: string }) => {
      const results = await c.subscriptions
        .find(payPal_subscription_id ? { payPal_subscription_id } : { user_id: new ObjectId(user_id) })
        .sort({ create_time: -1 })
        .toArray()

      // console.log("🚀 ~ find: ~ results:", results)

      if (!results?.length) throw new HTTPException(404, { message: t("user.noSubscriptionFound", "to borrow books, you'll need an active subscription. check out our plans and start reading today! "), cause: causes.not_subscriber })
      return results[0]
    },
    add: async (newSubscription: Partial<SUBSCRIPTION["storedData"]>) => {
      const { insertedId } = await c.subscriptions.insertOne(newSubscription as SUBSCRIPTION["storedData"])
      if (!insertedId) throw new HTTPException(500)
      return insertedId.toString()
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
          // { upsert: true }
        )
        if (!acknowledged) throw new HTTPException(500, { message: t("user.operationNotAcknowledged", "operation not acknowledged") })
        if (!matchedCount) throw new HTTPException(404, { message: t("noData", "there is no data available") })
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


  Copies: {
    find: async (book_id: string) => {
      //todo copie location
      const [result] = await c.BookCopies.find({ book_id: new ObjectId(book_id) }).project<{ _id: string }>({ _id: 1 }).toArray()
      return result._id
    },
    findAvailableCopy: async (book_id: string) => {
      //todo copie location
      const [result] = await c.BookCopies
        .find({ book_id: new ObjectId(book_id), status: "available" })
        .project<{ _id: string }>({ _id: 1 })
        .toArray()
      if (!result) throw new HTTPException(404, { message: t("resource.noCopyAvailable", "there is no copy available"), cause: causes.no_resource })
      return result._id
    },
    update: ({ _id, }: { _id?: string, }) => {
      let filter = { _id: new ObjectId(_id) }
      const updateFn = async (update: object) => {
        const { acknowledged, modifiedCount, matchedCount, upsertedId } = await c.BookCopies.updateOne(
          filter,
          update,
        )
        if (!acknowledged) throw new HTTPException(500, { message: t("user.operationNotAcknowledged", "operation not acknowledged") })
        if (!matchedCount) throw new HTTPException(404, { message: t("noData", "there is no data available") })
        if (matchedCount > 1) {
          console.count("there are more than one account")
          throw new HTTPException(500)
        }
        return upsertedId?.toString()
      }
      const data = async (v: Partial<COPIES["storedData"]>) => updateFn({ $set: v })
      return {
        data,
      }
    },
  },


  rentals: {
    getInfo: async <T extends (keyof RENTALS["coll"]), D extends T[]>({ _id, reader_id }: { _id?: string, reader_id?: string }, project: D, unProject?: D) => {

      const projectValue: Partial<Record<T, 1 | 0>> = {}
      if (project)
        project.forEach(e => { projectValue[e] = 1 })
      if (unProject)
        unProject.forEach(e => { projectValue[e] = 0 })

      const result = await c.Rentals.find(
        _id ? { "_id": new ObjectId(_id) } : { "reader_id": new ObjectId(reader_id) }
      ).project<RENTALS["coll"]>(projectValue).toArray()
      if (!result) {
        console.count("$collation not found")
        throw new HTTPException(404)
      }
      return result

    },
    add: async (newRent: Partial<RENTALS["coll"]>) => {
      const { insertedId } = await c.Rentals.insertOne(newRent)
      if (!insertedId) throw new HTTPException(500)
      return insertedId.toString()
    },
    update: ({ _id }: { _id?: string }) => {
      let filter = { _id: new ObjectId(_id) }
      const updateFn = async (update: object) => {
        const { acknowledged, modifiedCount, matchedCount, upsertedId } = await c.Rentals.updateOne(
          filter,
          update,
        )
        if (!acknowledged) throw new HTTPException(500, { message: t("user.operationNotAcknowledged", "operation not acknowledged") })
        if (!matchedCount) throw new HTTPException(404, { message: t("noData", "there is no data available") })
        if (matchedCount > 1) {
          console.count("there are more than one account")
          throw new HTTPException(500)
        }
        return upsertedId?.toString()
      }
      const data = async (set: Partial<RENTALS["coll"]>) => updateFn({ $set: set })
      return {
        data,
      }
    },
    unReturnedRents: async (reader_id: string) => {
      const [result] = await c.Rentals.aggregate<{ Total: number }>([
        {
          $match: {
            reader_id: new ObjectId(reader_id),
            status: { $ne: "returned" }
          }
        },

        { $count: "Total" }
      ]).toArray()
      return result?.Total || 0
    },
    rentsInPeriod: async (reader_id: string) => {
      const [result] = await c.Rentals.aggregate<{ Total: number }>([
        {
          $match: {
            reader_id: new ObjectId(reader_id),
            expiration_date: { $gt: new Date().toISOString() }
          }
        },

        { $count: "Total" }
      ]).toArray()
      return result?.Total || 0
    },
  },

  waitingList: {
    async add(user_id: string, book_id: string) {
      const { acknowledged, insertedId } = await c.waitingList.insertOne({
        book_id: new ObjectId(book_id),
        user_id: new ObjectId(user_id),
        addData: new Date().toISOString(),
      })
      if (!insertedId) throw new HTTPException(500)
      return insertedId.toString()
    },
    async userListsJoinedCount(user_id: string, max: number) {
      const [result] = await c.waitingList.aggregate<{ Total: number }>([
        { $match: { user_id: new ObjectId(user_id) } },
        { $count: "Total" }
      ]).toArray()
      if (result && result.Total > max) throw new HTTPException(429, { message: t("resource.maxRequests", "max requests reached ") })
    }
  },
  logs: {
    store: async (data: any) => {
      await c.logs.insertOne(data)
    }
  },
  agents: {
    rents: async (_id?: string) => {
      const result = await c.Rentals.aggregate<RENTALS["agent"]>([
        {
          ...(_id && {
            $match: {
              _id: new ObjectId(_id)
            }
          })
        },
        {
          $match: {
            status: { $in: ["pending", "delivering", "returning"] }
          }
        },
        {
          $lookup: {
            from: c.Users.collectionName,
            localField: "reader_id",
            foreignField: "_id",
            as: "user",
            pipeline: [
              {
                $project: {
                  _id: 1,
                  addresses: 1,
                  email: 1,
                  phoneNum: 1,
                },
              },
            ],
          },
        },
        {
          $lookup: {
            from: c.Rentals.collectionName,
            localField: "swapWith_id",
            foreignField: "_id",
            as: "swapWith",
            // pipeline: [
            //   {
            //     $project: {
            //       _id: 1,
            //       addresses: 1,
            //       email: 1,
            //       phoneNum: 1,
            //     },
            //   },
            // ],
          },
        },
      ]).toArray()

      console.log("🚀 ~ rents: ~ result:", result)
      UserRental_agent.array().parse(result)

      return result
    }
  }
}