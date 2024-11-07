// ! retrieved from db

import { z } from "zod"
import { bookDetailsSchema, bookSchema, ContributorSchema } from "./book"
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
  name: ContributorSchema.shape.name,
  role: ContributorSchema.shape.role,
  profileImageUrl: ContributorSchema.shape.profileImageUrl,
})

export const ArticleBooksSchema = z.object({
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
    work: z.object({ statsRatingSchema: z.object({ averageRating: z.number(), ratingsCount: z.number() }) })
  })
})


export const BookFastSearchSchema = z.object({
  isCopyAvailable: BookFullDetailsSchema.shape.isCopyAvailable,
  details: z.object({
    title: bookDetailsSchema.shape.title,
    imageUrl: bookDetailsSchema.shape.imageUrl,
    work: z.object({ statsRatingSchema: z.object({ averageRating: z.number() }) })
  })
})

