/* eslint-disable @typescript-eslint/no-unused-vars */
import { infiniteQueryOptions, keepPreviousData, queryOptions } from '@tanstack/react-query'
// import axios from 'axios'
import { type searchQuery, searchParamsObject } from '../../../types.js'
import { client, fetch } from './hcClient.js'

export const BookDetailsOptions = (id: string) => queryOptions({
  queryKey: ['Book', id],
  queryFn: () => fetch(async () => await client.api.books.info[':_id'].$get({
    param: { _id: id }
  })),
})
export const ContributorDetailsOptions = (id: string) => queryOptions({
  queryKey: ['Contributor', id],
  queryFn: () => fetch(async () => await client.api.contributor.Info[":id"].$get({
    param: id
  })),
})
export const SeriesDetailsOptions = (id: string) => queryOptions({
  queryKey: ['series', id],
  queryFn: () => fetch(async () => await client.api.series.Info[":id"].$get({
    param: id
  })),
})

export const SearchOptions = (query: searchQuery) =>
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
export const FilteredBooksOptions = (query: searchParamsObject) =>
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

export const bookReviewsOptions = (id: string) =>
  queryOptions({
    queryKey: ['bookReview', id],
    queryFn: () => fetch(async () => await client.api.books.reviews[':legacyId'].$get({
      param: { legacyId: id }
    })),
    // enabled: !!string,
  })

