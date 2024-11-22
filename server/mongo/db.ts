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
  seriesFullDetails
} from '../../types'

import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";
import { BookFullDetailsSchema, ArticleSearchSchema, FastSearchSchema } from "../../schema/dbResults";
import { ContributorSchema, seriesFullDetailSchema } from "../../schema/book";

let c: connectReturnType;

// const collation = {
//   locale: 'en',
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
      format: 1,
      subGenres: 1,
      primaryGenres: 1,
      publicationTime: 1,
      imageUrl: 1,
      inLanguage: 1,
      reviewsCount: 1,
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
      c.Books.createIndex(
        { 'details.titleComplete': 'text', "details.isbn": 'text' },
        { name: 'text.name_alternative_names' },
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
  getAllSubGenres: async () => {
    const result = await c.Books.distinct('details.subGenres',/*  { 'details.genres': { $ne: null } }, */)
    if (!result || result.length === 0) throw new HTTPException(500)
    return result.sort() as string[]
  },
  getAllFormats: async () => {
    const result = await c.Books.distinct('details.format',/*  { 'details.genres': { $ne: null } }, *//*  { collation } */)
    if (!result || result.length === 0) throw new HTTPException(500, { message: "database_error" })
    return result.sort()
  },
  filterBooks: async (query: searchParamsObject, limit = 10) => {
    console.log("🚀 ~ filterBooks: ~ query:", query)
    let { copyCondition, format, inLang, isCopyAvailable, primaryGenres, sortBy, subGenres, value_level, PageNum = 1, numPages } = query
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

    // const results = await c.Books.find({
    //   ...(format?.length && {
    //     "details.format": { $all: format }
    //   }),
    //   // ...(copyCondition?.length && {
    //   //   "details.copyCondition": { $in: copyCondition }
    //   // }),
    //   ...(inLang?.length && {
    //     "details.inLanguage": { $in: inLang }
    //   }),
    //   ...(primaryGenres?.length && {
    //     "details.primaryGenres": { $all: primaryGenres }
    //   }),
    //   ...(subGenres?.length && {
    //     "details.subGenres": { $all: subGenres }
    //   }),
    //   ...(numberOfPages && {
    //     "details.numPages": numberOfPages
    //   })
    // }).project<bookArticle>(
    //   projects.BookArticle
    //   /* //! */// @ts-ignore
    // ).sort(sortBPipeline)
    //   .skip(skip)
    //   .limit(limit + 1)
    //   .toArray()
    // console.log('res', results)

    if (results.length === 0) throw new HTTPException(404, { message: "no match was found, try removing some filters" })

    const remains = !!(results.length > limit)
    if (remains) { results.length = limit; }
    return { results, remains }


  },
  getGameDetails: async (id: string) => {
    const result = await c.Books.aggregate<bookFullDetails>([
      {
        $match: { _id: new ObjectId(id) }
      }, {
        $project: {
          details: 1,
          addedDate: 1,
          isCopyAvailable,
        }
      },
      {
        $lookup: {
          from: c.Contributors.collectionName,
          localField: "details.secondaryContributors_ids",
          foreignField: "_id",
          as: "secondaryContributors",
        },
      },
      {
        $lookup: {
          from: c.Contributors.collectionName,
          localField: "details.primaryContributor_id",
          foreignField: "_id",
          as: "primaryContributor",
        },
      },
      {
        $lookup: {
          from: c.Series.collectionName,
          localField: "details.bookSeries.series_id",
          foreignField: "_id",
          as: "series",
          pipeline: [{
            $project: { works: 0 }
          }]
        },
      },
      {
        $project: {
          details: {
            secondaryContributors_ids: 0, primaryContributor_id: 0
          }
        }
      }
    ]).toArray()

    if (result.length === 0) throw new HTTPException(404, { message: "the game is not added yet or it is no longer available" })

    // console.log("parsing BookFullDetailsSchema.array().parse(result)")
    // BookFullDetailsSchema.array().parse(result)

    return result[0]
  },
  getContributorDetails: async (id: string) => {
    const results = await c.Contributors.aggregate<contributorFullDetails>([
      {
        $match: {
          "_id": new ObjectId(id)
        }
      },
      {
        $lookup: {
          from: c.Books.collectionName,
          localField: "_id",
          foreignField: "details.primaryContributor_id",
          as: "booksContributed",
          pipeline: [
            {
              $project: {
                details: {
                  title: 1,
                  imageUrl: 1,
                  inLanguage: 1,
                  publicationTime: 1,
                },
              },
            },
          ],
        },
      },
      {
        $lookup: {
          from: c.Books.collectionName,
          localField: "_id",
          foreignField: "details.secondaryContributors_ids",
          as: "booksContributed",
          pipeline: [
            {
              $project: {
                details: {
                  _id: 1,
                  title: 1,
                  imageUrl: 1,
                  inLanguage: 1,
                  publicationTime: 1,
                },
              },
            },
          ],
        },
      },
    ]).toArray()

    if (!results.length) throw new HTTPException(404)

    console.log("parsing ContributorSchema.array().parse(results)")
    ContributorSchema.array().parse(results)

    return results[0]
  },
  getSeriesDetails: async (id: string) => {
    const results = await c.Contributors.aggregate<seriesFullDetails>([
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
                details: {
                  title: 1,
                  imageUrl: 1,
                  inLanguage: 1,
                  publicationTime: 1,
                },
              },
            },
          ],
        },
      },
    ]).toArray()
    // const results = await c.Contributors.find<contributorResults>({
    //   "_id": new ObjectId(id)
    // }).toArray()

    if (!results.length) throw new HTTPException(404)

    console.log("parsing seriesFullDetailSchema.array().parse(results)")
    seriesFullDetailSchema.array().parse(results)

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
          coll: "Contributor",
          pipeline: [
            { $match: { $text: { $search: string } } },
            { $addFields: { searchType: "contributor" } },
            {
              $project: {
                name: 1,
                profileImageUrl: 1,
                legacyId: 1,
                webUrl: 1,
                role: 1,
                searchType: 1,
                score: { $meta: "textScore" },

              },
            },
          ],
        },
      },
      {
        $unionWith: {
          coll: "Series",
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
    ArticleSearchSchema.array().parse(results)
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
          coll: "Contributor",
          pipeline: [
            { $match: { $text: { $search: string } } },
            { $addFields: { searchType: "contributors" } },
            {
              $project: {
                name: 1,
                profileImageUrl: 1,
                role: 1,
                searchType: 1,
                score: { $meta: "textScore" },

              },
            },
          ],
        },
      },
      {
        $unionWith: {
          coll: "Series",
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
    ]).toArray()

    FastSearchSchema.array().parse(results)



    if (results.length === 0) throw new HTTPException(404)

    return results

  },

}