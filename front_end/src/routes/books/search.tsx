import { createFileRoute } from '@tanstack/react-router'
import { SearchOptions } from '../../queries/options'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '../../error'
import { SearchQuerySchema } from '../../../../schema/queries'
import { Fragment } from 'react'
import { ArticleBooks, ArticleContributor, ArticleSeries } from '../../../../utils/types'
import { baseUrls } from '../../utils/variables'

export const Route = createFileRoute('/books/search')({
  component: () => {
    const search = Route.useSearch()
    const { data, hasNextPage, fetchNextPage, isFetchingNextPage } = useSuspenseInfiniteQuery(
      SearchOptions(search),
    )

    // const [Books,Contributor,series] = data.
    // console.log('🚀 ~ Route ~ data:', data)

    return (
      <div>
        {data.pages.map((group) => (
          <Fragment key={`GamesData?.pages_${group.nextPage}`}>
            <div >
              <small>books</small>
              <div>
                {group?.results?.filter(g => g.searchType === "book").map((article) => (
                  <Article book={article} />
                ))}
              </div>
            </div>
            <div >
              <small>Contributor</small>
              <div>
                {group?.results?.filter(g => g.searchType === "contributor").map((article) => (
                  <Contributor contributor={article} />
                ))}
              </div>
            </div>
            <div >
              <small>series</small>
              <div>
                {group?.results?.filter(g => g.searchType === "series").map((article) => (
                  <Series series={article} />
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
              <div>loading first page</div>
            }
          </button>
        )}
        {/* {data.pages[0].results[0].details.imageUrl}
        <img src={data.pages[0].results[0].details.imageUrl} alt="" /> */}
      </div>
    )
  },
  errorComponent: PostErrorComponent,
  validateSearch: zodSearchValidator(
    SearchQuerySchema,
  ),
  loaderDeps(opts) {
    return opts
  },
  loader({
    context: { queryClient },
    deps: { search },
  }) {
    // console.log("🚀 ~ loader ~ deps:", search)
    return queryClient.ensureInfiniteQueryData(
      SearchOptions(search),
    )
  }
})


function Article({ book }: { book: ArticleBooks, },) {
  return (
    <>
      <article
        className=""
      >
        <img
          className=""
          src={book.details.imageUrl}
          alt={book.details.title}
          loading="lazy"
          sizes="(max-width:680px) 90vw, 33vw"
        />
        <span>{book.details.title} </span>


      </article>
    </>

  );
}
function Contributor({ contributor }: { contributor: ArticleContributor, }) {
  return (
    <>
      <article
        className=""
      >
        <img
          className=""
          src={baseUrls.profileImageUrl + contributor.profileImageUrl}
          alt={contributor.name}
          loading="lazy"
          sizes="(max-width:680px) 90vw, 33vw"
        />
        <span>{contributor.name} </span>
        <span>{contributor.role} </span>


      </article>
    </>

  );
}
function Series({ series }: { series: ArticleSeries, }) {
  return (
    <>
      <article
        className=""
      >
        <img
          className=""
          src={series.works[0].img}
          loading="lazy"
          sizes="(max-width:680px) 90vw, 33vw"
        />
        <span>{series.title} </span>


      </article>
    </>

  );
}
