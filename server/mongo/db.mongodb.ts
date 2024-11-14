import { z } from "zod";
import { connect, mongoDbClient, connectReturnType } from "./connexions";
import {
  type searchQuery,
  type BookFullDetails,
  type ArticleSearch,
  type FastSearch,
  type searchObject,
  type ArticleBooks
} from '../../utils/types'

import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";
import { BookFullDetailsSchema, ArticleSearchSchema, FastSearchSchema } from "../../schema/dbResults";

let c: connectReturnType;

const collation = {
  locale: 'en',
  strength: 2,
  alternate: 'shifted',
  maxVariable: 'punct',
}

const isCopyAvailable = { $cond: [{ $eq: ["$copies_Id", []] }, false, true] }
const projects = {
  isCopyAvailable,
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
  contributorArticle: {
    name: 1,
    profileImageUrl: 1,
    legacyId: 1,
    webUrl: 1,
    role: 1
  },
  contributorFastSearch: {
    name: 1,
    profileImageUrl: 1,
    role: 1
  },
  BookFastSearch: {
    isCopyAvailable,
    details: {
      title: 1,
      imageUrl: 1,
      work: {
        statsRatingSchema: {
          averageRating: 1
        }
      }
    }
  }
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
  // booksCount: async () => c.Books.estimatedDocumentCount(),
  getAllSubGenres: async () => {
    // c.Books().find({ "details": { "publicationTime"} })
    const result = await c.Books.distinct('details.subGenres',/*  { 'details.genres': { $ne: null } }, */)
    if (!result || result.length === 0) throw new HTTPException(500)
    return result.sort() as string[]
  },
  getAllFormats: async () => {
    const result = await c.Books.distinct('details.format',/*  { 'details.genres': { $ne: null } }, */ { collation })
    if (!result || result.length === 0) throw new HTTPException(500, { message: "database_error" })
    return result.sort()
  },
  filterBooks: async (query: searchObject, limit = 10) => {
    console.log("🚀 ~ filterBooks: ~ query:", query)
    let { copyCondition, format, inLang, isCopyAvailable, primaryGenres, sortBy, subGenres, value_level, PageNum = 1, numPages } = query
    const skip = (limit + 1) * (PageNum - 1)

    const sortByPipeline =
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


    const results = await c.Books.find({
      ...(format?.length && {
        "details.format": { $all: format }
      }),
      ...(copyCondition?.length && {
        "details.copyCondition": { $all: copyCondition }
      }),
      ...(inLang?.length && {
        "details.inLanguage": { $all: inLang }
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
    }).project<ArticleBooks>(
      projects.BookArticle
      /* //! */// @ts-ignore
    ).sort(sortByPipeline)
      .skip(skip)
      .limit(limit + 1)
      .toArray()
    // console.log('res', results)

    if (results.length === 0) throw new HTTPException(404, { message: "no match was found, try removing some filters" })

    const remains = !!(results.length > limit)
    if (remains) { results.length = limit; }
    return { results, remains }


  },
  // searchGameTitle: (query: titleSearchQuery, limit = 10) => {
  //   const { PageNum, string } = query
  //   const skip = (limit + 1) * (PageNum - 1)
  //   return {
  //     async article() {
  //       const results = await c.Books.aggregate<ArticleBooks>([
  //         { $match: { $text: { $search: string } } },
  //         {
  //           $project: {
  //             ...projects.BookArticle,
  //             score: { $meta: 'textScore' },
  //           },
  //         },
  //         { $sort: { score: { $meta: 'textScore' } } },
  //         { $skip: skip },
  //         { $limit: 10 },
  //         { $project: { score: 0 } },
  //       ],
  //         { collation },
  //       ).toArray()
  //       if (results.length === 0) throw new HTTPException(404)

  //       const remains = !!(results.length > limit)
  //       if (remains) { results.length = limit; }
  //       return { results, remains }
  //     },
  //     async fast() {
  //       const results = await c.Books.aggregate<BookFastSearch>([
  //         { $match: { $text: { $search: string } } },
  //         {
  //           $project: {
  //             ...projects.BookFastSearch,
  //             score: { $meta: 'textScore' },
  //           },
  //         },
  //         { $sort: { score: { $meta: 'textScore' } } },
  //         { $limit: 10 },
  //         { $project: { score: 0 } },
  //       ],
  //         { collation },
  //       ).toArray()
  //       if (results.length === 0) throw new HTTPException(404)
  //       return results

  //     },
  //   }
  // },
  // searchContributors: (query: titleSearchQuery, limit = 10) => {
  //   const { PageNum, string } = query
  //   const skip = (limit + 1) * (PageNum - 1)

  //   return {
  //     async article() {
  //       const results = await c.Contributors.aggregate<ContributorType>([
  //         { $match: { $text: { $search: string } } },
  //         {
  //           $project: {
  //             ...projects.contributorArticle,
  //             score: { $meta: 'textScore' },
  //           },
  //         },
  //         { $sort: { score: { $meta: 'textScore' } } },
  //         { $skip: skip },
  //         { $limit: 10 },
  //         { $project: { score: 0 } },
  //       ],
  //         { collation }
  //       ).toArray()
  //       if (results.length === 0) throw new HTTPException(404)

  //       const remains = !!(results.length > limit)
  //       if (remains) { results.length = limit; }
  //       return { results, remains }
  //     },
  //     async fast() {
  //       const result = await c.Contributors.aggregate<contributorFastSearch>(
  //         [
  //           { $match: { $text: { $search: string } } },
  //           {
  //             $project: {
  //               ...projects.contributorFastSearch,
  //               score: { $meta: 'textScore' },
  //             },
  //           },
  //           // { $match: { score: { $gt: 0.5 } } },
  //           { $sort: { score: { $meta: 'textScore' } } },
  //           { $limit: limit },
  //           { $project: { score: 0 } },
  //         ],
  //         { collation },
  //       ).toArray()
  //       if (result.length === 0) throw new HTTPException(404)
  //       return result
  //     }
  //   }

  // },
  getGameDetails: async (id: string) => {
    //  await c.Books.find(
    //   { _id: new ObjectId(id) },
    // ).project<>({
    //   details: 1, addedDate: 1, isCopyAvailable: projects.isCopyAvailable
    // }).toArray()

    const result = await c.Books.aggregate<BookFullDetails>([
      {
        $match: { _id: new ObjectId(id) }
      }, {
        $project: {
          details: 1,
          addedDate: 1,
          isCopyAvailable: projects.isCopyAvailable,
        }
      },
      {
        $lookup: {
          from: "Contributor",
          localField: "details.secondaryContributors_ids",
          foreignField: "_id",
          as: "secondaryContributors",
        },
      },
      {
        $lookup: {
          from: "Contributor",
          localField: "details.primaryContributor_id",
          foreignField: "_id",
          as: "primaryContributor",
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

    BookFullDetailsSchema.array().parse(result)

    return result[0]
  },
  search: async (query: searchQuery, limit = 10) => {
    const { PageNum, string } = query
    const skip = (limit + 1) * (PageNum - 1)


    const results = await c.Books.aggregate<ArticleSearch>([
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
                ...projects.contributorArticle,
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

    /* //! */// @ts-expect-error undefined in nt assignable t document
    const results = await c.Books.aggregate<FastSearch>([
      { $match: { $text: { $search: string } } },
      { $addFields: { searchType: c.Books.collectionName } },
      {
        $project: {
          ...projects.BookFastSearch,
          score: { $meta: "textScore" },
          searchType: 1,
        },
      },
      {
        $unionWith: {
          coll: "Contributor",
          pipeline: [
            { $match: { $text: { $search: string } } },
            { $addFields: { searchType: c.Contributors.collectionName } },
            {
              $project: {
                ...projects.contributorFastSearch,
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
                searchType: c.Series.collectionName,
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

    FastSearchSchema.parse(results)



    if (results.length === 0) throw new HTTPException(404)

    return results

  },
}