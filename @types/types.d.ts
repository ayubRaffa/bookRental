import { z } from "zod"
import { CopiesSchema, bookDetailsSchema, bookQuoteSchema, bookReviewsSchema, bookSchema, bookSeriesSchema, ContributorSchema, seriesSchema, workSchema, waitListSchema, waitListClientSchema } from "../schema/dataStored"
import { ArticleBooksSchema, ArticleContributorSchema, ArticleSeriesSchema, BookFastSearchSchema, BookFullDetailsSchema, contributorFastSearchSchema, ContributorFullDetailsSchema, ContributorScrapedInfoSchema, seriesFastSearchSchema, seriesFullDetailSchema } from "../schema/dbResults"
import { searchParamsObjectSchema, SearchQuerySchema } from "../schema/queries"
import { clientGeolocation, clientUpdateUserMutationSchema, UpdateUserMutationSchema, userClientSchema, userMutationSchema, userResults, UserSigninMutationSchema, userStoredDataSchema, verifyUserMutationSchema } from "../schema/user"
import { subscriptionsResults, subscriptionsStoredData } from "../schema/subscription"
import { rentalsColl, rentalsHistoryClient, UserRental_agent } from "../schema/rentals"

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


export interface SEARCH_RESULTS {
  fastSearch: z.infer<typeof BookFastSearchSchema> | z.infer<typeof contributorFastSearchSchema> | z.infer<typeof seriesFastSearchSchema>
  articleSearch: z.infer<typeof ArticleBooksSchema> | z.infer<typeof ArticleContributorSchema> | z.infer<typeof ArticleSeriesSchema>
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
  update: z.infer<typeof UpdateUserMutationSchema>
  clientUpdate: z.infer<typeof clientUpdateUserMutationSchema>
  // userClientAdresses: z.infer<typeof userClientAdresses>
}




export interface SUBSCRIPTION {
  storedData: z.infer<typeof subscriptionsStoredData>
  results: z.infer<typeof subscriptionsResults>

}

export interface SERVER_ERROR {
  message: string
  cause?: string;
  status?: number
}

export interface PLANS {
  id: string
  name: "basic" | "pro" | "family"
  label: string,
  description: string,

  payPal_plan_id: string,
  monthFee: number,
  period: "monthly" | "yearly",

  features: string[]
  max_books_per_month: number,
  max_concurrent_books: number,

  // additional_benefits: null

}


export interface RENTALS {
  coll: z.infer<typeof rentalsColl>
  client: z.infer<typeof rentalsHistoryClient>
  agent:z.infer<typeof UserRental_agent>
}
export interface WAIT_LIST {
  coll: z.infer<typeof waitListSchema>
  client: z.infer<typeof waitListClientSchema>
}