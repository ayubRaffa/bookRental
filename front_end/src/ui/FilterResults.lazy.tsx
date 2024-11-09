import { FilteredBooksOptions } from '@/queries/options'
import { Route } from '@/routes'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { Fragment } from 'react'
import { BookArticle } from './BookArticle'

export const FilterResults = () => {
  const search = Route.useSearch()

  const { data, hasNextPage, fetchNextPage, isFetchingNextPage } = useSuspenseInfiniteQuery(FilteredBooksOptions(search))

  return (
      <div>
        <div className=''>

          {data.pages.map((group) => (
            <Fragment key={`GamesData?.pages_${group.nextPage}`}>
              <div >
                <small>books</small>
                <div>
                  {group?.results.map((article) => (
                    <Fragment key={`GamesData?.pages_article_${article.details.title}`}>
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
                <div>
                  loading next page
                </div>
              )
                :
                <div>fetch next page</div>
              }
            </button>
          )}
        </div>
      </div>
  )
}
