/* eslint-disable @typescript-eslint/no-unused-vars */
import { infiniteQueryOptions, keepPreviousData, NoInfer, QueryKey, queryOptions, useQuery, UseQueryOptions } from '@tanstack/react-query'
// import axios from 'axios'
import { client, fetch } from '../hcClient.js'
import { PARAMS, SERVER_ERROR } from '../../../../types.js'




export const BookDetailsOptions = (_id?: string) => queryOptions({
  queryKey: ['book', _id],
  queryFn: () => fetch(async () => await client.api.books.info[':_id'].$get({
    param: { _id: _id! }
  })),
  enabled: !!_id
})
export const ContributorDetailsOptions = (_id: string, legacyId: string | undefined) => queryOptions({
  queryKey: ['contributor', _id],
  queryFn: () => fetch(async () => await client.api.contributor.Info[":_id"].$get({
    param: { _id },
    query: { legacyId }
  })),
})
export const SeriesDetailsOptions = (_id: string) => queryOptions({
  queryKey: ['series', _id],
  queryFn: () => fetch(async () => await client.api.series.Info[":_id"].$get({
    param: { _id }
  })),
})

export const SearchOptions = (query: PARAMS["searchQuery"]) =>
  infiniteQueryOptions({
    queryKey: ['search', query],
    queryFn: ({ pageParam = 1 }) => fetch(async () => await client.api.books["BookSearch"].$get({
      query: {
        ...query,
        PageNum: pageParam.toString()
      }
    })),
    enabled: !!query.string,
    getNextPageParam: ({ nextPage }) => nextPage,
    initialPageParam: 1
  })

export const FastSearchOptions = (string: string) =>
  queryOptions({
    queryKey: ['fast_search', string],
    queryFn: () => fetch(async () => await client.api.books["FastBookSearch"].$get({
      query: { string }
    })),
    enabled: !!string,
    placeholderData: keepPreviousData
    // throwOnError: false,
  })


// type query = typeof client.api.books.filters.$get
export const FilteredBooksOptions = (query: PARAMS["filtersQuery"]) =>
  infiniteQueryOptions({
    queryKey: ['filtered__Books', query],
    queryFn: ({ pageParam = 1 }) => fetch(async () => await client.api.books["filters"].$post({
      json: {
        ...query,
        PageNum: pageParam

      }
    })),
    getNextPageParam: ({ nextPage }) => nextPage,
    initialPageParam: 1
  })


export const GenresOptions = () =>
  queryOptions({
    queryKey: ['genres'],
    queryFn: () => fetch(async () => await client.api.books.subGenres.$get()),
    // enabled: !!string,
  })

export const BookReviewsOptions = (id: string) =>
  queryOptions({
    queryKey: ['bookReview', id],
    queryFn: () => fetch(async () => await client.api.books.reviews[':legacyId'].$get({
      param: { legacyId: id }
    })),
    // enabled: !!string,
  })

export const BookQuotesOptions = (quotesId: string) =>
  queryOptions({
    queryKey: ['BookQuotes', quotesId],
    queryFn: () => fetch(async () => await client.api.books.quotes[":quotesId"].$get({
      param: { quotesId }
    })),
    // enabled: !!string,
  })
export const SimilarBookOptions = (genres: string[]) => {
  console.log("🚀 ~ genres:", genres)
  return queryOptions({
    queryKey: ['SimilarBook', genres],
    queryFn: () => fetch(async () => await client.api.books.similarBooks.$get({
      query: { genres }
    })),
    enabled: !!genres,
  })
}


// export const BookCopiesOptions = (_id: string) => queryOptions({
//   queryKey: ['book', _id],
//   queryFn: () => fetch(async () => await client.api.books.info[':_id'].$get({
//     param: { _id }
//   })),
// })