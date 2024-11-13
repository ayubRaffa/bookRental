import { createFileRoute } from '@tanstack/react-router'
import { SearchOptions } from '../../lib/queriesOptions'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '../../ui/Error'
import { SearchQuerySchema } from '../../../../schema/queries'
import { Fragment } from 'react'
import { BookArticle } from '@/ui/BookArticle'
import { ContributorArticle } from '@/ui/ContributorArticle'
import { SeriesArticle } from '@/ui/SeriesArticle'

export const Route = createFileRoute('/books/_Books/search')({
  component: () => {
    const search = Route.useSearch()
    const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
      useSuspenseInfiniteQuery(SearchOptions(search))

    // const [Books,Contributor,series] = data.
    // console.log('🚀 ~ Route ~ data:', data)

    return (
      <div>
        {data.pages.map((group) => (
          <Fragment key={`GamesData?.pages_${group.nextPage}`}>
            <div>
              <small>books</small>
              <div>
                {group?.results
                  ?.filter((g) => g.searchType === 'book')
                  .map((article) => <BookArticle book={article} />)}
              </div>
            </div>
            <div>
              <small>Contributor</small>
              <div>
                {group?.results
                  ?.filter((g) => g.searchType === 'contributor')
                  .map((article) => (
                    <ContributorArticle contributor={article} />
                  ))}
              </div>
            </div>
            <div>
              <small>series</small>
              <div>
                {group?.results
                  ?.filter((g) => g.searchType === 'series')
                  .map((article) => <SeriesArticle series={article} />)}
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
              <div>loading first page</div>
            )}
          </button>
        )}
        {/* {data.pages[0].results[0].details.imageUrl}
        <img src={data.pages[0].results[0].details.imageUrl} alt="" /> */}
      </div>
    )
  },
  errorComponent: PostErrorComponent,
  validateSearch: zodSearchValidator(SearchQuerySchema),
  loaderDeps(opts) {
    return opts
  },
  loader({ context: { queryClient }, deps: { search } }) {
    // console.log("🚀 ~ loader ~ deps:", search)
    return queryClient.ensureInfiniteQueryData(SearchOptions(search))
  },
})
