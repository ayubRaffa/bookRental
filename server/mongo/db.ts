import { z } from "zod";
import { connect, mongoDbClient, connectReturnType } from "./connexions";
import { type BooksFastLookUp, type contributorFastLookUp, type BookFullDetails, type searchObject, type ArticleBooks, type titleSearchQuery } from '../utils/types'

import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";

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
  article: {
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
        statsRatingSchema: {
          averageRating: 1
        }
      }
    }
  },
  fastSearch: {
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
      c = await connect(mongoDbClient)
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
  booksCount: async () => c.Books.estimatedDocumentCount(),
  getAllGenres: async () => {
    // c.Books().find({ "details": { "publicationTime"} })
    const result = await c.Books.distinct('details.genres',/*  { 'details.genres': { $ne: null } }, */ { collation })
    if (!result || result.length === 0) throw new HTTPException(500, { message: "database_error" })
    return result.sort()
  },
  getAllFormats: async () => {
    const result = await c.Books.distinct('details.format',/*  { 'details.genres': { $ne: null } }, */ { collation })
    if (!result || result.length === 0) throw new HTTPException(500, { message: "database_error" })
    return result.sort()
  },
  filterBooks: async (query: searchObject, limit = 10) => {
    console.log("🚀 ~ filterBooks: ~ query:", query)
    let { copyCondition, format, inLang, isCopyAvailable, primaryGenres, sortBy, subGenres, value_level, PageNum = 1 } = query
    const skip = (limit + 1) * (PageNum - 1)

    const sortByPipeline =
      sortBy === "most-reviewed" ? { "details.reviewsCount": -1 } :
        (sortBy === "rating" ? { "details.rating": -1 } :
          (sortBy === "most-read" ? { "numTimeRented": -1 } : { "addedDate": 1 }))

    const results = await c.Books.find({
      ...(format && {
        details: { format: { $all: format } }
      }),
      ...(copyCondition && {
        details: { copyCondition: { $all: copyCondition } }
      }),
      ...(inLang && {
        details: { inLang: { $all: inLang } }
      }),
      ...(primaryGenres && {
        details: { primaryGenres: { $all: primaryGenres } }
      }),
      ...(subGenres && {
        details: { subGenres: { $all: subGenres } }
      })
    }).project<ArticleBooks>(
      projects.article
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
  searchGameTitle: async (query: titleSearchQuery, limit = 10) => {
    const { PageNum, slim, string } = query
    const skip = (limit + 1) * (PageNum - 1)
    const project = slim ? projects.fastSearch : projects.article

    // const results = await c.Books.find({ details: { titleComplete } })
    const results = await c.Books.aggregate<ArticleBooks>([
      { $match: { $text: { $search: string } } },
      {
        $project: {
          ...projects.article,
          score: { $meta: 'textScore' },
        },
      },
      { $sort: { score: { $meta: 'textScore' } } },
      { $skip: skip },
      { $limit: 10 },
      { $project: { score: 0 } },
    ]).toArray()

    if (results.length === 0) throw new HTTPException(404)

    const remains = !!(results.length > limit)
    if (remains) { results.length = limit; }
    return { results, remains }
  },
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
    console.log("🚀 ~ getGameDetails: ~ result:", result)

    // if (result.length === 0) throw createHttpError(404, t('game.gameNotAdded', 'the game is not added yet or it is no longer available') || '')
    return result[0]
  },
  BooksFastLookUp: async (text: string, limit = 10) => {
    const result = await c.Books.aggregate<BooksFastLookUp>(
      [
        { $match: { $text: { $search: text } } },
        {
          $project: {
            ...projects.fastSearch,
            score: { $meta: 'textScore' },
          },
        },
        // { $match: { score: { $gt: 0.5 } } },
        { $sort: { score: { $meta: 'textScore' } } },
        { $limit: limit },
        { $project: { score: 0 } },
      ],
      {
        collation
      },
    ).toArray()
    if (result.length === 0) throw new HTTPException(404)
    return result
  },
  contributorFastLookUp: async (text: string, limit = 10) => {
    const result = await c.Contributors.aggregate<contributorFastLookUp>(
      [
        { $match: { $text: { $search: text } } },
        {
          $project: {
            details: { name: 1, role: 1, profileImageUrl: 1 },
            score: { $meta: 'textScore' },
          },
        },
        // { $match: { score: { $gt: 0.5 } } },
        { $sort: { score: { $meta: 'textScore' } } },
        { $limit: limit },
        { $project: { score: 0 } },
      ],
      {
        collation
      },
    ).toArray()
    if (result.length === 0) throw new HTTPException(404)
    return result
  },
}