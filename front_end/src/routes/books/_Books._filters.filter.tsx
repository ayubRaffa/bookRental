import { FilteredBooksOptions } from '@/lib/queriesOptions'
import { BookArticle } from '@/ui/BookArticle'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { Fragment } from 'react'
import { searchObjectSchema } from '../../../../schema/queries'
import { PostErrorComponent } from '@/ui/Error'
import { FiBookOpen, FiSliders } from 'react-icons/fi'
import { FaBookOpen } from 'react-icons/fa'
import { LuBookOpen } from 'react-icons/lu'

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
    <>
      <div className="relative border-b border-border w-3/4 self-center mx-auto">
        <button className='flex gap-2 items-center absolute rounded-md right-1/2 top-1/2 -translate-y-1/2 translate-x-1/2 bg-background px-4 py-2'>
          <FaBookOpen className='opacity-50' />
          {/* <LuBookOpen className='opacity-50' /> */}
          <small>books</small>
        </button>
      </div>
      <section className="rounded-xl  py-6 ">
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
      </section>
    </>
  )
}
