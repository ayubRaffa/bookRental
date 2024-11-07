import { createFileRoute } from '@tanstack/react-router'
import { titleBooksSearchOptions } from '../../queries/options'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '../../error'
import { titleSearchQuerySchema } from '../../../../schema/queries'

export const Route = createFileRoute('/books/search')({
  component: () => {
    const search = Route.useSearch()
    const { data } = useSuspenseInfiniteQuery(
      titleBooksSearchOptions({ ...search, slim: false }),
    )
    // console.log('🚀 ~ Route ~ data:', data)

    return (
      <div>
        {data.pages[0].results[0].details.imageUrl}
        <img src={data.pages[0].results[0].details.imageUrl} alt="" />
      </div>
    )
  },
  errorComponent: PostErrorComponent,
  validateSearch: zodSearchValidator(
    titleSearchQuerySchema.omit({ slim: true }),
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
      titleBooksSearchOptions({ ...search, slim: false }),
    )
  },
})
