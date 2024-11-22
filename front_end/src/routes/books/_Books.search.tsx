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
import { FaBookOpen, FaUserCircle } from 'react-icons/fa'
import { LuGroup } from 'react-icons/lu'
import { Section } from '@/components/Section'

export const Route = createFileRoute('/books/_Books/search')({
  component: () => {
    const search = Route.useSearch()
    const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
      useSuspenseInfiniteQuery(SearchOptions(search))


    return (
      <div >
        {data.pages.map((group) => (
          <Fragment key={`GamesData?.pages_${group.nextPage}`}>
            {group?.results
              .map((article) => (
                article.searchType === "book" ? (
                  <Section title='books' icon={
                    <FaBookOpen className='opacity-50' />
                  }>
                    <BookArticle key={`${article._id.toString()}`} book={article} />
                  </Section>
                ) : article.searchType === "contributor" ? (
                  <Section title='authors & contributors' icon={
                    <FaUserCircle className='opacity-50' />
                  }>
                    <ContributorArticle key={`${article._id.toString()}`} contributor={article} />
                  </Section>
                ) : article.searchType === "series" && (
                  <Section title='works & series' icon={
                    <LuGroup className='opacity-50' />
                  }>
                    <SeriesArticle key={`${article._id.toString()}`} series={article} />
                  </Section>
                )
              ))}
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
