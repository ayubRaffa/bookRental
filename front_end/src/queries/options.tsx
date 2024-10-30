import { queryOptions } from '@tanstack/react-query'
// import axios from 'axios'
import { client } from '../lib/client'
import { ClientResponse } from 'hono/client';

async function fetchBooks<T>(clientResponse: () => Promise<ClientResponse<T, number, "json">>) {
  const res = await clientResponse()
  if (!res.ok) {
    const error = await res.text()
    throw error
  }
  const data = await res.json();
  return data
}



export const BooksRes = async () => await client.api.books.$get("/")



// const fetchBooks = () => axios.get("/api/books").then(e => e.data)

export const BooksQueryOptions = queryOptions({
  queryKey: ['Books'],
  queryFn: () => fetchBooks(BooksRes),
})

