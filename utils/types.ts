import { z } from "zod"
import { bookCopiesSchema, bookQuoteSchema, bookReviewsSchema, bookSchema, bookSeriesSchema, ContributorSchema, seriesSchema, workSchema } from "../schema/book"
import { ArticleBooksSchema, BookFastSearchSchema, BookFullDetailsSchema, BooksFastLookUpSchema, contributorFastSearchSchema } from "../schema/dbResults"
import { searchObjectSchema, titleSearchQuerySchema } from "../schema/queries"

export type BookType = z.infer<typeof bookSchema>
export type ContributorType = z.infer<typeof ContributorSchema>
export type SeriesType = z.infer<typeof seriesSchema>
export type BookCopiesType = z.infer<typeof bookCopiesSchema>
export type WorkType = z.infer<typeof workSchema>
export type bookSeriesType = z.infer<typeof bookSeriesSchema>
export type bookReviewsType = z.infer<typeof bookReviewsSchema>
export type bookQuoteType = z.infer<typeof bookQuoteSchema>

// ! db queries
export type BooksFastLookUp = z.infer<typeof BooksFastLookUpSchema>
export type contributorFastSearch = z.infer<typeof contributorFastSearchSchema>
export type searchObject = z.infer<typeof searchObjectSchema>
export type BookFullDetails = z.infer<typeof BookFullDetailsSchema>
export type ArticleBooks = z.infer<typeof ArticleBooksSchema>
export type titleSearchQuery = z.infer<typeof titleSearchQuerySchema>
export type BookFastSearch = z.infer<typeof BookFastSearchSchema>


// ! error type
export type ServerError = {
  message: string,
  status: number
}