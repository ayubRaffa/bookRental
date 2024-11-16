/* eslint-disable @typescript-eslint/no-unused-vars */
import { infiniteQueryOptions, keepPreviousData, queryOptions } from '@tanstack/react-query'
// import axios from 'axios'
import { type searchObject, type searchQuery } from '../../../utils/types.js'
import { client, fetchBooks } from './hcClient.js'



export const BookDetailsOptions = (id: string) => queryOptions({
  queryKey: ['Book', id],
  queryFn: () => fetchBooks(async () => await client.api.books.info[':id'].$get({
    param: { id }
  })),
})
// export const FilterOptions = (id: string) => queryOptions({
//   queryKey: ['Book', id],
//   queryFn: () => fetchBooks(async () => await client.api.books.info[':id'].$get({
//     param: { id }
//   })),
// })

export const SearchOptions = (query: searchQuery) =>
  infiniteQueryOptions({
    queryKey: ['search', query],
    queryFn: ({ pageParam = 1 }) => fetchBooks(async () => await client.api.books["BookSearch"].$get({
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
    queryFn: () => fetchBooks(async () => await client.api.books["FastBookSearch"].$get({
      query: { string }
    })),
    enabled: !!string,
    placeholderData: keepPreviousData
    // throwOnError: false,
  })


// type query = typeof client.api.books.filters.$get
export const FilteredBooksOptions = (query: searchObject) =>
  infiniteQueryOptions({
    queryKey: ['filtered__Books', query],
    queryFn: ({ pageParam = 1 }) => fetchBooks(async () => await client.api.books["filters"].$post({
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
    queryFn: () => fetchBooks(async () => await client.api.books.subGenres.$get()),
    // enabled: !!string,
  })

