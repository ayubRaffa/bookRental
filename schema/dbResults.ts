// ! retrieved from db

import { z } from "zod"
import { bookDetailsSchema, bookSchema, ContributorSchema, seriesSchema } from "./book"
import { fallback } from "@tanstack/router-zod-adapter"



export const BooksFastLookUpSchema = z.object({
  // _id: z.instanceof(ObjectId),
  details: z.object({
    title: bookSchema.shape.details.shape.title,
    publicationTime: bookSchema.shape.details.shape.publicationTime,
    imageUrl: bookSchema.shape.details.shape.imageUrl,
  })
})

export const BookFullDetailsSchema = z.object({
  // _id: z.instanceof(ObjectId),
  details: bookDetailsSchema.omit({ primaryContributor_id: true, secondaryContributors_ids: true }),
  addedDate: bookSchema.shape.addedDate,
  isCopyAvailable: z.boolean(),
  primaryContributor: z.object({
    name: ContributorSchema.shape.name,
    profileImageUrl: ContributorSchema.shape.profileImageUrl,
    role: ContributorSchema.shape.role
  }),
  secondaryContributors: z.object({
    name: ContributorSchema.shape.name,
    profileImageUrl: ContributorSchema.shape.profileImageUrl,
    role: ContributorSchema.shape.role
  })
})

export const contributorFastSearchSchema = z.object({
  // _id: z.instanceof(ObjectId),
  searchType: z.literal("contributor"),
  name: ContributorSchema.shape.name,
  role: ContributorSchema.shape.role,
  profileImageUrl: ContributorSchema.shape.profileImageUrl,
})

export const ArticleBooksSchema = z.object({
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
    work: z.object({ statsRatingSchema: z.object({ averageRating: z.number(), ratingsCount: z.number() }).optional() })
  })
})


export const BookFastSearchSchema = z.object({
  searchType: z.literal("book"),
  isCopyAvailable: BookFullDetailsSchema.shape.isCopyAvailable,
  details: z.object({
    title: bookDetailsSchema.shape.title,
    imageUrl: bookDetailsSchema.shape.imageUrl,
    work: z.object({ statsRatingSchema: z.object({ averageRating: z.number() }) })
  })
})

// export const ArticleContributorSchema = z.intersection(
//   ContributorSchema,
//   z.object({ searchType: z.literal("contributor") })
// )
export const ArticleContributorSchema = z.object({
  name: ContributorSchema.shape.name,
  profileImageUrl: ContributorSchema.shape.profileImageUrl,
  role: ContributorSchema.shape.role,
  webUrl: ContributorSchema.shape.webUrl.optional(),
  legacyId: ContributorSchema.shape.legacyId,
  searchType: z.literal("contributor")
})


export const ArticleSeriesSchema = z.intersection(
  seriesSchema,
  z.object({ searchType: z.literal("series") })
)

export const seriesFastSearchSchema = z.object({
  title: z.string(),
  worksCount: z.number(),
  searchType: z.literal("series"),
})



export const ArticleSearchSchema = z.union([
  ArticleBooksSchema.optional(),
  ArticleContributorSchema.optional(),
  ArticleSeriesSchema.optional()
]);


export const FastSearchSchema = z.union([
  BookFastSearchSchema.optional(),
  contributorFastSearchSchema.optional(),
  seriesFastSearchSchema.optional(),
]);
