import { z } from "zod"
import { bookCopiesSchema, bookQuoteSchema, bookReviewsSchema, bookSchema, bookSeriesSchema, ContributorSchema, seriesSchema, workSchema } from "../schema/book"
import { ArticleBooksSchema, ArticleContributorSchema, ArticleSearchSchema, ArticleSeriesSchema, BookFastSearchSchema, BookFullDetailsSchema, BooksFastLookUpSchema, contributorFastSearchSchema, FastSearchSchema } from "../schema/dbResults"
import { searchObjectSchema, SearchQuerySchema } from "../schema/queries"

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
export type searchQuery = z.infer<typeof SearchQuerySchema>
export type BookFastSearch = z.infer<typeof BookFastSearchSchema>
export type ArticleBooks = z.infer<typeof ArticleBooksSchema>
export type ArticleContributor = z.infer<typeof ArticleContributorSchema>
export type ArticleSeries = z.infer<typeof ArticleSeriesSchema>
export type FastSearch = z.infer<typeof FastSearchSchema>



export type ArticleSearch = z.infer<typeof ArticleSearchSchema>




// ! error type
export type ServerError = {
  message: string,
  status: number
}