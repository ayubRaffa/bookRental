import { fallback } from "@tanstack/router-zod-adapter"
import { z } from "zod"




export const AuthorRole = z.union([z.literal("Translator"), z.literal("Translation"), z.literal("Author"), z.literal("Adapter"), z.literal("Illustrator")])
export const book_Value_level = z.union([z.literal(1), z.literal(2), z.literal(3)])
export const copyCondition = z.enum(["new", "like-new", "ok", "worn"])
export const primaryGenres = z.enum(["Non-Fiction", "Fiction", "Classic", "Young-readers", "Drama", "Children's-literatures", "Crime & Mystery"]).array()
export const bookFormat = z.union([z.literal("paperback"), /* z.literal("kindle edition"), */ z.literal("mass market paperback"), z.literal("hardcover"), z.literal("large print")]).nullable()
export const inLanguage = z.union([z.literal("Arabic"), z.literal("French"), z.literal("English")])
export const sortBy = z.enum(["rating", "most reviewed", "most read", "recently added", "book pages"])
export const recommandationsSchema = z.enum(["popular-now", "recently-added", "for-you", "best-seller", "Top-10's"]).nullable()


// export const searchType = z.enum(["Books", "Contributor", "Series"])
// export type searprimaryGenresject = z.infer<typeof primaryGenres>

// ! filters and sort

export const searchParamsObjectSchema = z.object({
  PageNum: fallback(z.number().min(1).optional(), 1),
  inLang: fallback(inLanguage.array().optional(), []),
  format: fallback(bookFormat.array().optional(), []),
  numPages: fallback(z.number().optional(), 10000),
  subGenres: fallback(z.array(z.string()).optional(), []),
  primaryGenres: fallback(primaryGenres.optional(), []),
  value_level: fallback(book_Value_level.optional(), 1),
  copyCondition: fallback(copyCondition.array().optional(), []),
  isCopyAvailable: fallback(z.boolean().optional(), false),
  sortBy: fallback(sortBy.optional(), "recently added")
})

export const SearchQuerySchema = z.object({
  string: fallback(z.string().min(3), ""),
  PageNum: fallback(z.number(), 1).default(1)
})