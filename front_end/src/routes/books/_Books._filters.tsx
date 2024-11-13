import { PostErrorComponent } from '@/ui/Error'
import { FilteredBooksOptions, GenresOptions } from '@/lib/queriesOptions'
import { useSuspenseInfiniteQuery, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useRouteContext, useSearch } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { Fragment } from 'react'
import { searchObjectSchema } from '../../../../schema/queries'
import { BookArticle } from '@/ui/BookArticle'

export const Route = createFileRoute('/books/_Books/_filters')({
  component: Component,
  loader({
    context: {
      queryClient
    },
  }) {
    return queryClient.ensureQueryData(GenresOptions())
  },
  errorComponent: ({ error, reset }) => {
    return <PostErrorComponent error={error} reset={reset} />
  },
  pendingComponent: () => <div>loading components</div>
})

function Component() {
  const { data } = useSuspenseQuery(GenresOptions())
  const subGenres = useSearch({
    from: '/books/_Books/_filters/filter', select(search) {
      return search.subGenres
    },
  })
  return (
    <div>
      <div className='grid grid-cols-4 gap-2'>
        {data.map(g => (
          <Link
            key={`sub_genres_${g}`}
            className={`border border-border ${subGenres?.includes(g) ? 'border-destructive' : ''}`}
            search={(s) => {
              return {
                ...s,
                subGenres: s?.subGenres
                  ? subGenres?.includes(g) ? s.subGenres.filter(e => g !== e) : [...s.subGenres, g]
                  : [g]
              }

            }}
            to='/books/filter'  >
            <span>{g}</span>
          </Link>
        ))}
      </div>
      <Outlet />
    </div>
  )
}
