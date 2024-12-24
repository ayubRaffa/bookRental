import { z } from "zod"
import { CopiesSchema, bookDetailsSchema, bookQuoteSchema, bookReviewsSchema, bookSchema, bookSeriesSchema, ContributorSchema, seriesSchema, workSchema } from "./schema/dataStored"
import { ArticleBooksSchema, ArticleContributorSchema, ArticleSearchSchema, ArticleSeriesSchema, BookFastSearchSchema, BookFullDetailsSchema, contributorFastSearchSchema, ContributorFullDetailsSchema, ContributorScrapedInfoSchema, FastSearchSchema, seriesFastSearchSchema, seriesFullDetailSchema } from "./schema/dbResults"
import { searchParamsObjectSchema, SearchQuerySchema } from "./schema/queries"
import { userClientSchema, userMutationSchema, userResults, UserSigninMutationSchema, userStoredDataSchema, verifyUserMutationSchema } from "./schema/user"
import { subscriptionsResults, subscriptionsStoredData } from "./schema/subscription"


export interface BOOK {
  storedData: z.infer<typeof bookSchema>
  details: z.infer<typeof bookDetailsSchema>
  Series: z.infer<typeof bookSeriesSchema>
  Reviews: z.infer<typeof bookReviewsSchema>
  Quotes: z.infer<typeof bookQuoteSchema>
  fullDetails: z.infer<typeof BookFullDetailsSchema>
  article: z.infer<typeof ArticleBooksSchema>
}

export interface CONTRIBUTOR {
  storedData: z.infer<typeof ContributorSchema>
  fullDetails: z.infer<typeof ContributorFullDetailsSchema>
  ScrapedInfo: z.infer<typeof ContributorScrapedInfoSchema>
}


export interface SERIES {
  storedData: z.infer<typeof seriesSchema>
  fullDetails: z.infer<typeof seriesFullDetailSchema>
}


export interface COPIES {
  storedData: z.infer<typeof CopiesSchema>
}

export interface WORK {
  storedData: z.infer<typeof workSchema>
}



type bookArticle = z.infer<typeof ArticleBooksSchema>
type bookFastSearch = z.infer<typeof BookFastSearchSchema>
type seriesFastSearchSchema = z.infer<typeof seriesFastSearchSchema>
type seriesArticle = z.infer<typeof ArticleSeriesSchema>
type contributorFastSearch = z.infer<typeof contributorFastSearchSchema>
type contributorArticle = z.infer<typeof ArticleContributorSchema>
export interface SEARCH_RESULTS {
  fastSearch: (bookFastSearch | contributorFastSearch | seriesFastSearchSchema)
  articleSearch: (bookArticle | contributorArticle | seriesArticle)
}


export interface PARAMS {
  searchQuery: z.infer<typeof SearchQuerySchema>
  filtersQuery: z.infer<typeof searchParamsObjectSchema>
}


// ! user
export interface USER {
  storedData: z.infer<typeof userStoredDataSchema>
  client: z.infer<typeof userClientSchema>
  results: z.infer<typeof userResults>
  verifyMutation: z.infer<typeof verifyUserMutationSchema>
  signUpMutation: z.infer<typeof userMutationSchema>
  signInMutation: z.infer<typeof UserSigninMutationSchema>
}




export interface SUBSCRIPTION {
  storedData: z.infer<typeof subscriptionsStoredData>
  results: z.infer<typeof subscriptionsResults>

}

// ! error type
export interface SERVER_ERROR {

  message: string;
  name: string;
  stack?: string | undefined;
  cause?: string;
  status: number
}