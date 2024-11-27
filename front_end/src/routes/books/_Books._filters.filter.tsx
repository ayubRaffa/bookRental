import { FilteredBooksOptions } from '@/lib/queriesOptions'
import { BookArticle } from '@/ui/BookArticle'
import { useQuery, useSuspenseInfiniteQuery } from '@tanstack/react-query'
import {
  createFileRoute,
  useRouteContext,
  useRouter,
  useSearch,
} from '@tanstack/react-router'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { Fragment, useContext } from 'react'
import { searchParamsObjectSchema } from '../../../../schema/queries'
import { PostErrorComponent } from '@/ui/Error'
import { TfiArrowRight } from 'react-icons/tfi'
import { FaBookOpen } from 'react-icons/fa'
import { Section } from '@/components/Section'
import { GiBookshelf } from 'react-icons/gi'

export const Route = createFileRoute('/books/_books/_filters/filter')({
  component: Component,
  validateSearch: zodSearchValidator(searchParamsObjectSchema),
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
  const primaryGenres = useRouteContext({
    from: '/books/_books/_filters/filter',
    select(search) {
      return search.userState[0]?.preferences.primaryGenres
    },
  })

  const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useSuspenseInfiniteQuery(
      FilteredBooksOptions({ ...search, primaryGenres: primaryGenres }),
    )

  // const g = useSearch({
  //   from: "/books/_Books/_filters/filter", select(search) {
  //     return search.primaryGenres
  //   },
  // })

  return (
    <Section
      noWrap
      title={primaryGenres ? primaryGenres[0] : 'books'}
      icon={
        // <FaBookOpen className='opacity-50' />
        <GiBookshelf className="opacity-50" />
      }
    >
      <>
        <div>
          {data.pages.map((group) => (
            <Fragment key={`GamesData?.pages_${group.nextPage}`}>
              <div className="articlesContainer">
                {group?.results.map((article) => (
                  <Fragment
                    key={`GamesData?.pages_article_${article.details.title}`}
                  >
                    <BookArticle book={article} />
                  </Fragment>
                ))}
              </div>
            </Fragment>
          ))}
        </div>
        {hasNextPage && (
          <>
            {isFetchingNextPage ? (
              <span>loading next page</span>
            ) : (
              <button
                type="button"
                className="flex gap-2 items-center text-xl my-6 self-end text-secondary-foreground"
                onClick={() => {
                  void fetchNextPage()
                }}
              >
                <small>fetch next page</small>
                <TfiArrowRight className="size-3" />
                {/* <LuArrowRightCircle />
                  <LuArrowRightSquare /> */}
              </button>
            )}
          </>
        )}
      </>
    </Section>
  )
}
