import { z } from "zod"
import { ArticleBooksSchema, bookCopiesSchema, BookFullDetailsSchema, bookSchema, bookSeriesSchema, BooksFastLookUpSchema, contributorFastLookUpSchema, ContributorSchema, filterBooksSchema, searchObjectSchema, seriesSchema, titleSearchQuerySchema, workSchema } from "./Schema"

export type BookType = z.infer<typeof bookSchema>
export type ContributorType = z.infer<typeof ContributorSchema>
export type SeriesType = z.infer<typeof seriesSchema>
export type BookCopiesType = z.infer<typeof bookCopiesSchema>
export type WorkType = z.infer<typeof workSchema>
export type bookSeriesType = z.infer<typeof bookSeriesSchema>

// ! db queries
export type BooksFastLookUp = z.infer<typeof BooksFastLookUpSchema>
export type contributorFastLookUp = z.infer<typeof contributorFastLookUpSchema>
export type searchObject = z.infer<typeof searchObjectSchema>
export type BookFullDetails = z.infer<typeof BookFullDetailsSchema>
export type ArticleBooks = z.infer<typeof ArticleBooksSchema>
export type titleSearchQuery = z.infer<typeof titleSearchQuerySchema>


// ! error type
export type ServerError = {
  message: string,
  status: number
}