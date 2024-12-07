import { z } from "zod"
import { CopiesSchema, bookDetailsSchema, bookQuoteSchema, bookReviewsSchema, bookSchema, bookSeriesSchema, ContributorSchema, seriesSchema, workSchema } from "./schema/dataStored"
import { ArticleBooksSchema, ArticleContributorSchema, ArticleSearchSchema, ArticleSeriesSchema, BookFastSearchSchema, BookFullDetailsSchema, contributorFastSearchSchema, ContributorFullDetailsSchema, ContributorScrapedInfoSchema, FastSearchSchema, seriesFastSearchSchema, seriesFullDetailSchema } from "./schema/dbResults"
import { searchParamsObjectSchema, SearchQuerySchema } from "./schema/queries"
import { userStoredDataSchema } from "./schema/user"


// ! book types
export type book = z.infer<typeof bookSchema>
export type bookDetails = z.infer<typeof bookDetailsSchema>
export type bookSeries = z.infer<typeof bookSeriesSchema>
export type bookReviews = z.infer<typeof bookReviewsSchema>
export type bookQuote = z.infer<typeof bookQuoteSchema>
// export type BooksFastLookUp = z.infer<typeof BooksFastLookUpSchema>
export type bookFullDetails = z.infer<typeof BookFullDetailsSchema>
export type bookFastSearch = z.infer<typeof BookFastSearchSchema>
export type bookArticle = z.infer<typeof ArticleBooksSchema>

// ! Contributor types
export type contributor = z.infer<typeof ContributorSchema>
export type contributorFastSearch = z.infer<typeof contributorFastSearchSchema>
export type contributorArticle = z.infer<typeof ArticleContributorSchema>
export type contributorFullDetails = z.infer<typeof ContributorFullDetailsSchema>

export type ContributorScrapedInfo = z.infer<typeof ContributorScrapedInfoSchema>

// export type contributorScrapedData =

// ! series type
export type series = z.infer<typeof seriesSchema>
export type seriesFastSearchSchema = z.infer<typeof seriesFastSearchSchema>
export type seriesArticle = z.infer<typeof ArticleSeriesSchema>
export type seriesFullDetails = z.infer<typeof seriesFullDetailSchema>



export type copies = z.infer<typeof CopiesSchema>


export type work = z.infer<typeof workSchema>


export type searchQuery = z.infer<typeof SearchQuerySchema>
export type fastSearchResults = (bookFastSearch | contributorFastSearch | seriesFastSearchSchema)

// export type ArticleSearch = z.infer<typeof ArticleSearchSchema>
export type articleSearchResults = (bookArticle | contributorArticle | seriesArticle)


export type searchParamsObject = z.infer<typeof searchParamsObjectSchema>


// ! user

export type userStoredData =z.infer<typeof userStoredDataSchema>


// ! error type
export type serverError = {
  message: string,
  status: number
}