import { PostErrorComponent } from '@/error'
import { FilteredBooksOptions } from '@/queries/options'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useRouteContext } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { Fragment } from 'react'
import { searchObjectSchema } from '../../../../schema/queries'
import { BookArticle } from '@/ui/BookArticle'

export const Route = createFileRoute('/books/_Books/filter')({
  component: Component,
  validateSearch: zodSearchValidator(searchObjectSchema),
  loaderDeps({ search }) {
    return { search }
  },
  loader({
    context: {
      queryClient,
      userState: { '0': user },
    },
    deps: { search },
  }) {
    return queryClient.ensureInfiniteQueryData(
      FilteredBooksOptions({
        ...search,
        primaryGenres: user?.preferences.primaryGenres,
      }),
    )
  },
  errorComponent: ({ error, reset }) => {
    return <PostErrorComponent error={error} reset={reset} />
  },
})

function Component() {
  const search = Route.useSearch()

  const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useSuspenseInfiniteQuery(FilteredBooksOptions(search))

  return (
    <div>
      <div className="">
        {data.pages.map((group) => (
          <Fragment key={`GamesData?.pages_${group.nextPage}`}>
            <div>
              <small>books</small>
              <div className="articlesContainer">
                {group?.results.map((article) => (
                  <Fragment
                    key={`GamesData?.pages_article_${article.details.title}`}
                  >
                    <BookArticle book={article} />
                  </Fragment>
                ))}
              </div>
            </div>
          </Fragment>
        ))}
        {hasNextPage && (
          <button
            type="button"
            className=" m-1 p-2 text-xl mb-6 self-start"
            onClick={() => {
              void fetchNextPage()
            }}
          >
            {isFetchingNextPage ? (
              <div>loading next page</div>
            ) : (
              <div>fetch next page</div>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
