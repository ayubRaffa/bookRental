import { z } from "zod";
import { connect, mongoDbClient, connectReturnType } from "./connexions";
import {
  type searchQuery,
  type bookFullDetails,
  type articleSearchResults,
  type fastSearchResults,
  type searchParamsObject,
  type bookArticle,
  type contributorFullDetails,
  seriesFullDetails,
  userStoredData
} from '../../types'

import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";
import { BookFullDetailsSchema, ContributorFullDetailsSchema } from "../../schema/dbResults";
import { InputRegex } from "../../utils/utils";


let c: connectReturnType;

// const collation = {
//   locale: 'ar',
//   strength: 2,
//   alternate: 'shifted',
//   maxVariable: 'punct',
// }

const isCopyAvailable = { $cond: [{ $eq: ["$copies_Id", []] }, false, true] }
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
  connectToGamesDB: async () => {
    try {
      if (c) return;
      c = await connect(mongoDbClient)
      console.count("connected")
      // c.Books.dropIndexes()
      c.Books.createIndex(
        { 'details.title': 'text', "work.originalTitle": "text" },
        { name: 'title' },
      )
      c.Contributors.createIndex({
        "name": 'text'
      })
      c.Series.createIndex({
        'title': "text"
      })


    } catch (error: any) {
      console.log("🚀 ~ connectToGamesDB: ~ error:", error)
      new HTTPException(500, { message: error?.message || "unable to connect to database" })
    }
  },
  // ! books contributors and series
  getAllSubGenres: async () => {
    const result = await c.Books.distinct('details.subGenres',/*  { 'details.genres': { $ne: null } }, */)
    if (!result?.length) throw new HTTPException(500)
    return result.sort() as string[]
  },
  getAllFormats: async () => {
    const result = await c.Books.distinct('details.format',/*  { 'details.genres': { $ne: null } }, *//*  { collation } */)
    if (!result?.length) throw new HTTPException(500, { message: "database_error" })
    return result.sort()
  },
  filterBooks: async (query: searchParamsObject, limit = 10) => {
    console.log("🚀 ~ filterBooks: ~ query:", query)
    let { copyCondition, format, inLang, isCopyAvailable, primaryGenres, sortBy, subGenres, value_level, PageNum = 1, numPages } = query
    console.log("🚀 ~ filterBooks: ~ primaryGenres:", primaryGenres)
    const skip = (limit + 1) * (PageNum - 1)

    const sortBPipeline =
      sortBy === "most reviewed"
        ? { "details.reviewsCount": -1 }
        : sortBy === "rating"
          ? { "details.work.statsRating.averageRating": -1 }
          : sortBy === "most read"
            ? { "numTimeRented": -1 }
            : sortBy === "book pages"
              ? { "details.numPages": -1 }
              : { "addedDate": 1 }

    const numberOfPages = numPages && (numPages <= 100
      ? { $lte: numPages }
      : numPages === 500
        ? { $gte: 100, $lt: 500 }
        : { $gte: 1000 })

    //todo copy condition filter

    const results = await c.Books.aggregate<bookArticle>([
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


    if (results.length === 0) throw new HTTPException(404, { message: "no match was found, try removing some filters" })
    console.log("🚀 ~ filterBooks: ~ results:", results)

    const remains = !!(results.length > limit)
    if (remains) { results.length = limit; }
    return { results, remains }


  },
  getBookDetails: async (id: string) => {
    const result = await c.Books.aggregate<bookFullDetails>([
      {
        $match: { _id: new ObjectId(id) }
      },
      {
        $addFields: {
          isCopyAvailable,
        },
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
          "book.con": 0,
        }
      }
    ]).toArray()

    if (result.length === 0) throw new HTTPException(404, { message: "the game is not added yet or it is no longer available" })

    console.log("parsing BookFullDetailsSchema.array().parse(result)")
    BookFullDetailsSchema.array().parse(result)

    return result[0]
  },
  getContributorDetails: async (id: string) => {
    const _id = new ObjectId(id)
    const results = await c.Contributors.aggregate<contributorFullDetails>([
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

    console.log("🚀 ~ getContributorDetails: ~ results:", results)

    if (!results.length) throw new HTTPException(404)

    console.log("parsing ContributorSchema.array().parse(results)")
    ContributorFullDetailsSchema.array().parse(results)

    return results[0]
  },
  getSeriesDetails: async (id: string) => {
    console.log("🚀 ~ getSeriesDetails: ~ id:", id)
    const results = await c.Series.aggregate<seriesFullDetails>([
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



    console.log("🚀 ~ getSeriesDetails: ~ results:", results)

    // const results = await c.Contributors.find<contributorResults>({
    //   "_id": new ObjectId(id)
    // }).toArray()

    if (!results.length) throw new HTTPException(404)

    // console.log("parsing seriesFullDetailSchema.array().parse(results)")
    // seriesFullDetailSchema.array().parse(results)

    return results[0]
  },
  search: async (query: searchQuery, limit = 10) => {
    const { PageNum, string } = query
    const skip = (limit + 1) * (PageNum - 1)


    const results = await c.Books.aggregate<articleSearchResults>([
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
    console.log("🚀 ~ search: ~ results:", results)

    console.log('parsing ArticleSearchSchema')
    // ArticleSearchSchema.array().parse(results)
    console.log('parsed')


    if (results.length === 0) throw new HTTPException(404)



    const remains = !!(results.length > limit)
    if (remains) { results.length = limit; }
    return { results, remains }

  },
  fastSearch: async (string: string) => {

    const results = await c.Books.aggregate<fastSearchResults>([
      { $match: { $text: { $search: string } } },
      { $addFields: { searchType: "book" } },
      {
        $project: {
          isCopyAvailable,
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

  // ! user
  findUser: async (email: string) => {
    const results = await c.Users.find({ email }).toArray()
    if (!results?.length) throw new HTTPException(404, { message: "no such user" })
    return results[0]
  },
  getUserData: async (_id: string) => {
    const results = await c.Users.find({ _id: new ObjectId(_id) }).toArray()
    if (!results?.length) throw new HTTPException(404, { message: "no such user" })
    return results[0]
  },
  isUserExist: async (email: string): Promise<boolean> => {
    const [user] = await c.Users.find({ email }).project({ _id: 1 }).toArray()
    return !!user
  },
  addUser: async (newUser: userStoredData) => {
    const { acknowledged, insertedId } = await c.Users.insertOne(newUser)
    if (!insertedId) throw new HTTPException(500)
    return insertedId
  },
  updateUser: (id: string) => {
    const filter = InputRegex('mongodb_Id').test(id) ? { _id: new ObjectId(id) } : { email: id }
    console.log("🚀 ~ filter:", filter)
    const updateFn = async (update: object) => {
      console.log("🚀 ~ update ~ PipeLine:", update)
      const { acknowledged, modifiedCount, matchedCount, upsertedId } = await c.Users.updateOne(
        filter,
        update,
      )
      // throw "klsfdj"
      if (!acknowledged) throw new HTTPException(500, { message: "operation not acknowledged" })
      if (!matchedCount) throw new HTTPException(404, { message: "we couldn't found the account" })
      if (!modifiedCount) {
        return { modified: false }
      }
      if (matchedCount > 1) throw new HTTPException(500, { message: "there are more than one account" })
      return { upsertedId, modified: !upsertedId }
    }
    //todo
    // const setComment = async (comment: { gameId: string, text: string }) => db({
    //   $addToSet: {
    //     'feedBack.comments': {
    //     },
    //   },
    // })
    // const ResetPassWord = async (p: USER['passwordReset']) => db({ $set: { passwordReset: p } })
    // const updatePassword = async (oldPass: string, newPass: string) => db({ $set: { password: newPass } })
    // const setFavorites = async (fav: string) => db({ $addToSet: { favorites: fav } })
    // const DeleteFavorites = async (fav: string) => db({ $pull: { favorites: fav } })
    // const specs = async (s: USER_SPECS) => db({ $set: { pcSpecs: s } })
    const ValidateUser = async (v: userStoredData["validation"]) => updateFn({ $set: { validation: v } })
    // const UpdateValidationString = async (v: userStoredData["validation"]) => update({ $set: { 'validation.validationCode': string } })
    const UpdatePassWordValidationString = async (string: string) => updateFn({ $set: { 'validation': string } })
    const sendNotifications = async (notify: boolean) => updateFn({ $set: { notify } })
    return {
      // setComment,
      // setFavorites,
      // DeleteFavorites,
      // specs,
      // updatePassword,
      // ResetPassWord,
      ValidateUser,
      sendNotifications,
      // UpdateValidationString,
      UpdatePassWordValidationString,
    }
  },


}