import { FilteredBooksOptions } from '@/lib/queriesOptions'
import { BookArticle } from '@/ui/BookArticle'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { Fragment } from 'react'
import { searchObjectSchema } from '../../../../schema/queries'
import { PostErrorComponent } from '@/ui/Error'
import { FiArrowRight, FiBookOpen, FiSliders } from 'react-icons/fi'
import { FaArrowLeft, FaArrowRight, FaBookOpen, FaPager } from 'react-icons/fa'
import { LuArrowRight, LuArrowRightCircle, LuArrowRightFromLine, LuArrowRightSquare, LuArrowRightToLine, LuBookOpen } from 'react-icons/lu'
import { TfiArrowRight } from 'react-icons/tfi'
import { BookSection } from '@/ui/Section'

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

  const {
    data,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,

  } =
    useSuspenseInfiniteQuery(FilteredBooksOptions(search))
  return (
    <BookSection>
    <>
        <div >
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
                <TfiArrowRight className='size-3' />
                {/* <LuArrowRightCircle />
                  <LuArrowRightSquare /> */}
              </button>
            )}
          </>
      )}
    </>
    </BookSection>
  )
}
