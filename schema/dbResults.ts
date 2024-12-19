// ! retrieved from db

import { z } from "zod"
import { bookDetailsSchema, bookSchema, bookSeriesSchema, ContributorSchema, seriesSchema, workSchema } from "./dataStored"
import { fallback } from "@tanstack/router-zod-adapter"
import { AuthorRole } from "./queries"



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
  book: z.object({
    _id: z.any(),
    details: bookDetailsSchema.omit({ contributors: true }),
    addedDate: bookSchema.shape.addedDate,
    isCopyAvailable: z.boolean(),
    series: z.object({
      _id: z.any(),
      worksLength: z.number(),
      title: z.string()
    }).array()
  }),
  contributors: z.object({
    // _id: z.any(),
    role: AuthorRole,
    details: ContributorSchema.array()
  }).array(),
})

export const contributorFastSearchSchema = z.object({
  _id: z.any(),
  legacyId: z.string(),
  searchType: z.literal("contributors").optional(),
  name: ContributorSchema.shape.name,
  profileImageUrl: ContributorSchema.shape.profileImageUrl,
})

export const ArticleBooksSchema = z.object({
  _id: z.any(),
  searchType: z.literal("book").optional(),
  isCopyAvailable: BookFullDetailsSchema.shape.book.shape.isCopyAvailable,
  addedDate: bookSchema.shape.addedDate,
  details: z.object({
    title: bookDetailsSchema.shape.title,
    numPages: bookDetailsSchema.shape.numPages,
    // format: bookDetailsSchema.shape.format,
    subGenres: bookDetailsSchema.shape.subGenres,
    primaryGenres: bookDetailsSchema.shape.primaryGenres,
    publicationTime: bookDetailsSchema.shape.publicationTime,
    imageUrl: bookDetailsSchema.shape.imageUrl,
    inLanguage: bookDetailsSchema.shape.inLanguage,
    reviewsCount: bookDetailsSchema.shape.reviewsCount,
    legacyId: bookDetailsSchema.shape.legacyId.optional(),
    contributors: bookDetailsSchema.shape.contributors,
    // primaryContributor:bookDetailsSchema.shape.primaryContributor,
    work: z.object({ statsRating: z.object({ averageRating: z.number(), ratingsCount: z.number() }).optional() }),
    bookSeries: z.object({ position: z.string() }).optional()
  })
})


export const BookFastSearchSchema = z.object({
  _id: z.any(),
  searchType: z.literal("book").optional(),
  isCopyAvailable: BookFullDetailsSchema.shape.book.shape.isCopyAvailable,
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
  // webUrl: ContributorSchema.shape.webUrl.optional(),
  legacyId: ContributorSchema.shape.legacyId.optional().nullable(),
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
  z.object({ searchType: z.literal("series").optional() })
)

export const seriesFastSearchSchema = z.object({
  _id: z.any(),
  title: z.string(),
  worksCount: z.number(),
  searchType: z.literal("series").optional(),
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
  birthDay: z.string().nullable(),
  deathDate: z.string().nullable(),
  website: z.string().nullable(),
  bio: z.string().nullable(),
  bornIn: z.string().nullable()
})

export const ContributorFullDetailsSchema = ContributorSchema.extend({
  booksContributed: ArticleBooksSchema.array(),
});

export const seriesFullDetailSchema = seriesSchema.extend({
  books: ArticleBooksSchema.array(),
});