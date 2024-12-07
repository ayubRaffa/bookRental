import { createFileRoute } from '@tanstack/react-router'
import { SearchOptions } from '../../lib/bookQueriesOptions'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '../../ui/Error'
import { SearchQuerySchema } from '../../../../schema/queries'
import { Fragment } from 'react'
import { BookArticle } from '@/ui/BookArticle'
import { ContributorArticle } from '@/ui/ContributorArticle'
import { SeriesArticle } from '@/ui/SeriesArticle'
import { FaBookOpen, FaUserCircle } from 'react-icons/fa'
import { Section } from '@/components/Section'
import { MdLibraryBooks, MdOutlineManageSearch } from 'react-icons/md'

export const Route = createFileRoute('/books/_books/search')({
  component: () => {
    const search = Route.useSearch()
    const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
      useSuspenseInfiniteQuery(SearchOptions(search))

    return (
      <div className="flex flex-col items-center">
        <div className="flex gap-2 items-center">
          <MdOutlineManageSearch />
          <small>search results</small>
        </div>
        <div>
          {data.pages.map((group) => (
            <Fragment key={`GamesData?.pages_${group.nextPage}`}>
              {group?.results.map((article) =>
                article.searchType === 'book' ? (
                  <Section
                    title="books"
                    icon={<FaBookOpen className="opacity-50" />}
                  >
                    <div className="articlesContainer">
                      <BookArticle
                        key={`${article._id.toString()}`}
                        book={article}
                      />
                    </div>
                  </Section>
                ) : article.searchType === 'contributor' ? (
                  <Section
                    title="authors & contributors"
                    icon={<FaUserCircle className="opacity-50" />}
                  >
                    <div className='articlesContainer'>
                      <ContributorArticle
                        key={`${article._id.toString()}`}
                        contributor={article}
                      />
                    </div>
                  </Section>
                ) : (
                  article.searchType === 'series' && (
                    <Section
                      title="works & series"
                      icon={<MdLibraryBooks className="opacity-50" />}
                    >
                      <div className='articlesContainer'>
                        <SeriesArticle
                          key={`${article._id.toString()}`}
                          series={article}
                        />
                      </div>
                    </Section>
                  )
                ),
              )}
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
                <div>loading...</div>
              ) : (
                <div>load next page</div>
              )}
            </button>
          )}
          {/* {data.pages[0].results[0].details.imageUrl}
          <img src={data.pages[0].results[0].details.imageUrl} alt="" /> */}
        </div>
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
