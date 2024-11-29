// ! retrieved from db

import { z } from "zod"
import { bookDetailsSchema, bookSchema, bookSeriesSchema, ContributorSchema, seriesSchema, workSchema } from "./dataStored"
import { fallback } from "@tanstack/router-zod-adapter"



// export const BooksFastLookUpSchema = z.object({
//   _id: z.any(),
//   searchType: z.literal("book"),
//   details: z.object({
//     title: bookSchema.shape.details.shape.title,
//     publicationTime: bookSchema.shape.details.shape.publicationTime,
//     imageUrl: bookSchema.shape.details.shape.imageUrl,
//   })
// })

export const BookFullDetailsSchema = z.object({
  _id: z.any(),
  details: bookDetailsSchema,
  addedDate: bookSchema.shape.addedDate,
  isCopyAvailable: z.boolean(),
  primaryContributor: z.object({
    _id: z.any(),
    name: ContributorSchema.shape.name,
    profileImageUrl: ContributorSchema.shape.profileImageUrl,
  }).array(),
  secondaryContributors: z.object({
    _id: z.any(),
    name: ContributorSchema.shape.name,
    profileImageUrl: ContributorSchema.shape.profileImageUrl,
  }).array(),
  series: z.object({
    _id: z.any(),
    worksLength: z.number(),
    title: z.string()
  }).array()
})

export const contributorFastSearchSchema = z.object({
  _id: z.any(),
  searchType: z.literal("contributors"),
  name: ContributorSchema.shape.name,
  profileImageUrl: ContributorSchema.shape.profileImageUrl,
})

export const ArticleBooksSchema = z.object({
  _id: z.any(),
  searchType: z.literal("book"),
  isCopyAvailable: BookFullDetailsSchema.shape.isCopyAvailable,
  addedDate: bookSchema.shape.addedDate,
  details: z.object({
    title: bookDetailsSchema.shape.title,
    numPages: bookDetailsSchema.shape.numPages,
    format: bookDetailsSchema.shape.format,
    subGenres: bookDetailsSchema.shape.subGenres,
    primaryGenres: bookDetailsSchema.shape.primaryGenres,
    publicationTime: bookDetailsSchema.shape.publicationTime,
    imageUrl: bookDetailsSchema.shape.imageUrl,
    inLanguage: bookDetailsSchema.shape.inLanguage,
    reviewsCount: bookDetailsSchema.shape.reviewsCount,
    legacyId: bookDetailsSchema.shape.legacyId.optional(),
    work: z.object({ statsRating: z.object({ averageRating: z.number(), ratingsCount: z.number() }).optional() }),
    bookSeries: z.object({ position: z.string() }).optional()
  })
})


export const BookFastSearchSchema = z.object({
  _id: z.any(),
  searchType: z.literal("book"),
  isCopyAvailable: BookFullDetailsSchema.shape.isCopyAvailable,
  details: z.object({
    title: bookDetailsSchema.shape.title,
    imageUrl: bookDetailsSchema.shape.imageUrl,
  })
})

// export const ArticleContributorSchema = z.intersection(
//   ContributorSchema,
//   z.object({ searchType: z.literal("contributor") })
// )
export const ArticleContributorSchema = z.object({
  _id: z.any(),
  name: ContributorSchema.shape.name,
  profileImageUrl: ContributorSchema.shape.profileImageUrl,
  webUrl: ContributorSchema.shape.webUrl.optional(),
  legacyId: ContributorSchema.shape.legacyId.optional(),
  searchType: z.literal("contributor")
})
// export const contributorScrapedDataSchema = z.object({
//   name: z.string().optional(),
//   profileImageUrl: ContributorSchema.shape.profileImageUrl,
//   webUrl: ContributorSchema.shape.webUrl.optional(),
//   legacyId: ContributorSchema.shape.legacyId.optional(),
//   searchType: z.literal("contributor")
// })


export const ArticleSeriesSchema = z.intersection(
  seriesSchema,
  z.object({ searchType: z.literal("series") })
)

export const seriesFastSearchSchema = z.object({
  _id: z.any(),
  title: z.string(),
  worksCount: z.number(),
  searchType: z.literal("series"),
})



export const ArticleSearchSchema = z.union([
  ArticleBooksSchema,
  ArticleContributorSchema,
  ArticleSeriesSchema
]);


export const FastSearchSchema = z.union([
  BookFastSearchSchema,
  contributorFastSearchSchema,
  seriesFastSearchSchema,
]);

export const ContributorScrapedInfoSchema = z.object({
  birthDay: z.string(),
  deathDate: z.string(),
  website: z.string(),
  bio: z.string(),
})

export const ContributorFullDetailsSchema = ContributorSchema.extend({
  booksContributed: ArticleBooksSchema.array(),
  booksWritten: ArticleBooksSchema.array()
});

export const seriesFullDetailSchema = seriesSchema.extend({
  books: ArticleBooksSchema.array(),
});