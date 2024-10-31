import { z } from "zod"
import { bookCopiesSchema, bookSchema, bookSeriesSchema, BooksFastLookUpSchema, contributorFastLookUpSchema, ContributorSchema, seriesSchema, workSchema } from "./Schema"

export type BookType = z.infer<typeof bookSchema>
export type ContributorType = z.infer<typeof ContributorSchema>
export type SeriesType = z.infer<typeof seriesSchema>
export type BookCopiesType = z.infer<typeof bookCopiesSchema>
export type WorkType = z.infer<typeof workSchema>
export type bookSeriesType = z.infer<typeof bookSeriesSchema>

// ! db queries
export type BooksFastLookUp = z.infer<typeof BooksFastLookUpSchema>
export type contributorFastLookUp = z.infer<typeof contributorFastLookUpSchema>