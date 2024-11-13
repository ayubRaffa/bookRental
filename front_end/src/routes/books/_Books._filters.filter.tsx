import { FilteredBooksOptions } from '@/lib/queriesOptions'
import { BookArticle } from '@/ui/BookArticle'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { Fragment } from 'react'
import { searchObjectSchema } from '../../../../schema/queries'
import { PostErrorComponent } from '@/ui/Error'

export const Route = createFileRoute('/books/_Books/_filters/filter')({
  component: Component,
  validateSearch: zodSearchValidator(searchObjectSchema),
  loaderDeps({ search }) {
    return { search }
  },
  errorComponent: ({ error, reset }) => {
    return <PostErrorComponent error={error} reset={reset} />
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
})

function Component() {
  const search = Route.useSearch()

  const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useSuspenseInfiniteQuery(FilteredBooksOptions(search))
  return (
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
  )
}
