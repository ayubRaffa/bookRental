import { z } from "zod"
import { bookCopiesSchema, bookDetailsSchema, bookQuoteSchema, bookReviewsSchema, bookSchema, bookSeriesSchema, ContributorSchema, seriesSchema, workSchema } from "../schema/book"
import { ArticleBooksSchema, ArticleContributorSchema, ArticleSearchSchema, ArticleSeriesSchema, BookFastSearchSchema, BookFullDetailsSchema, BooksFastLookUpSchema, contributorFastSearchSchema, FastSearchSchema, seriesFastSearchSchema } from "../schema/dbResults"
import { searchObjectSchema, SearchQuerySchema } from "../schema/queries"

export type Book = z.infer<typeof bookSchema>
export type bookDetails = z.infer<typeof bookDetailsSchema>
export type Contributor = z.infer<typeof ContributorSchema>
export type Series = z.infer<typeof seriesSchema>
export type BookCopies = z.infer<typeof bookCopiesSchema>
export type Work = z.infer<typeof workSchema>
export type bookSeries = z.infer<typeof bookSeriesSchema>
export type bookReviews = z.infer<typeof bookReviewsSchema>
export type bookQuote = z.infer<typeof bookQuoteSchema>

// ! db queries
export type BooksFastLookUp = z.infer<typeof BooksFastLookUpSchema>
export type contributorFastSearch = z.infer<typeof contributorFastSearchSchema>
export type seriesFastSearchSchema = z.infer<typeof seriesFastSearchSchema>
export type searchObject = z.infer<typeof searchObjectSchema>
export type BookFullDetails = z.infer<typeof BookFullDetailsSchema>
export type searchQuery = z.infer<typeof SearchQuerySchema>
export type BookFastSearch = z.infer<typeof BookFastSearchSchema>
export type ArticleBooks = z.infer<typeof ArticleBooksSchema>
export type ArticleContributor = z.infer<typeof ArticleContributorSchema>
export type ArticleSeries = z.infer<typeof ArticleSeriesSchema>
export type FastSearch = (BooksFastLookUp | contributorFastSearch | seriesFastSearchSchema)

export type ArticleSearch = z.infer<typeof ArticleSearchSchema>




// ! error type
export type ServerError = {
  message: string,
  status: number
}