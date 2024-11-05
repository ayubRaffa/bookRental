/* eslint-disable @typescript-eslint/no-unused-vars */
import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'
// import axios from 'axios'
import { type searchObject, type titleSearchQuery } from '../../../utils/types.js'
import { client, fetchBooks } from '@/lib/client.js';





export const BookDetailsOptions = (id: string) => queryOptions({
  queryKey: ['Book', id],
  queryFn: () => fetchBooks(async () => await client.api.books.info[':id{^[0-9a-fA-F]{24}$}'].$get({
    param: { id }
  })),
})

export const titleBooksSearchOptions = (query: titleSearchQuery) =>
  infiniteQueryOptions({
    queryKey: ['title_books_search', query],
    queryFn: () => fetchBooks(async () => await client.api.books["search"].$get({
      /* //! */// @ts-expect-error query parsed
      query
    })),
    enabled: !!query.string,
    getNextPageParam: ({ nextPage }) => nextPage,
    initialPageParam: 1
  })


// type query = typeof client.api.books.filters.$get
export const FilteredBooksOptions = (query: searchObject) =>
  infiniteQueryOptions({
    queryKey: ['filtered__Books', query],
    queryFn: () => fetchBooks(async () => await client.api.books["filters"].$get({
      /* //! */// @ts-expect-error query parsed
      query
    })),
    getNextPageParam: ({ nextPage }) => nextPage,
    initialPageParam: 1
  })



