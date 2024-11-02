/* eslint-disable @typescript-eslint/no-unused-vars */
import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query'
// import axios from 'axios'
import { client } from '../lib/client.js'
import { ClientResponse } from 'hono/client';
import { type searchObject, type titleSearchQuery } from '../../../server/utils/types.js'

async function fetchBooks<T>(clientResponse: () => Promise<ClientResponse<T, number, "json">>) {

  const res = await clientResponse()
  if (!res.ok) {
    const error = await res.text()
    throw { message: error || res.statusText || "server_error", status: res.status || "500" }
  }
  const data = await res.json();
  return data
}

// const BooksRes = async () => await client.api.books.$get("/")
/* export const BooksOptions = queryOptions({
  queryKey: ['Books'],
  queryFn: () => fetchBooks(BooksRes),
}) */


export const BookDetailsOptions = (id: string) => queryOptions({
  queryKey: ['Book', id],
  queryFn: () => fetchBooks(async () => await client.api.books.info[':id{^[0-9a-fA-F]{24}$}'].$get({
    param: { id }
  })),
})

// type query = typeof client.api.books.filters.$get
export const FilteredBooksOptions = (query: searchObject) => {
  return infiniteQueryOptions({
    queryKey: ['filtered__Books', query],
    queryFn: () => fetchBooks(async () => await client.api.books["filters"].$get({
      /* //! */// @ts-ignore
      query
    })),
    getNextPageParam: ({ nextPage }) => nextPage,
    initialPageParam: 1
  })
}


export const titleBooksSearchOptions = (query: titleSearchQuery) => {
  return infiniteQueryOptions({
    queryKey: ['title_books_search', query],
    queryFn: () => fetchBooks(async () => await client.api.books["search"].$get({
      /* //! */// @ts-ignore
      query
    })),
    enabled: !!query.string,
    getNextPageParam: ({ nextPage }) => nextPage,
    initialPageParam: 1
  })
}