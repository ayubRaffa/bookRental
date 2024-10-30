import { z } from "zod";
import { connect, mongoDbClient, connectReturnType } from "./server";
import { BooksFastLookUpSchema, contributorFastLookUpSchema } from '../../utils/Schema'

import { HTTPException } from 'hono/http-exception'
import { ObjectId } from "mongodb";

let coll: connectReturnType;

const collation = {
  locale: 'en',
  strength: 2,
  alternate: 'shifted',
  maxVariable: 'punct',
}

type BooksFastLookUp = z.infer<typeof BooksFastLookUpSchema>
type contributorFastLookUp = z.infer<typeof contributorFastLookUpSchema>

export default {
  connectToGamesDB: async () => {
    try {
      coll = connect(await mongoDbClient())
      coll.Books().createIndex(
        { 'details.titleComplete': 'text', "details.isbn": 'text' },
        { name: 'text.name_alternative_names' },
      )
      coll.Contributors().createIndex({
        "name": 'text'
      })
      coll.Series().createIndex({
        'title': "text"
      })


    } catch (error: any) {
      console.log("🚀 ~ connectToGamesDB: ~ error:", error)
      new HTTPException(500, { message: error?.message || "unable to connect to database" })
    }
  },
  booksCount: async () => coll.Books().estimatedDocumentCount(),
  getAllGenres: async () => {
    // coll.Books().find({ "details": { "publicationTime"} })
    const result = await coll.Books().distinct('details.genres',/*  { 'details.genres': { $ne: null } }, */ { collation })
    if (!result || result.length === 0) throw new HTTPException(500, { message: "database_error" })
    return result.sort()
  },
  getAllFormats: async () => {
    const result = await coll.Books().distinct('details.format',/*  { 'details.genres': { $ne: null } }, */ { collation })
    if (!result || result.length === 0) throw new HTTPException(500, { message: "database_error" })
    return result.sort()
  },
  getGameFullData: async (id: string) => {
    const result = await coll.Books().find(
      { _id: new ObjectId(id) },
    ).project({ "details": 1, "copyAvailable": { "copies_Id": { $exists: true, $not: { $size: 0 } } } }).toArray()
    // if (result.length === 0) throw createHttpError(404, t('game.gameNotAdded', 'the game is not added yet or it is no longer available') || '')
    return result[0]
  },
  BooksFastLookUp: async (text: string, limit = 10) => {
    const result = await coll.Books().aggregate<BooksFastLookUp>(
      [
        { $match: { $text: { $search: text } } },
        {
          $project: {
            details: { title: 1, publicationTime: 1, imageUrl: 1 },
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
    const result = await coll.Contributors().aggregate<contributorFastLookUp>(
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