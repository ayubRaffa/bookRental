import { createFileRoute } from '@tanstack/react-router'
import { titleBooksSearchOptions } from '../../queries/options'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { titleSearchQuerySchema } from '../../../../schema/dbResults'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'

export const Route = createFileRoute('/books/_pathless/search')({
  component: () => {
    const search = Route.useSearch()
    const { data } = useSuspenseInfiniteQuery(titleBooksSearchOptions(search))
    console.log("🚀 ~ Route ~ data:", data)

    return (
      <div>{data.pages[0].results[0].details.imageUrl}
        <img src={data.pages[0].results[0].details.imageUrl} alt="" />
      </div>
    )

  },
  validateSearch: zodSearchValidator(titleSearchQuerySchema),
  loaderDeps(opts) {
    return opts
  },
  loader({ context: { queryClient }, deps: { search }, params, location, preload, route }) {
    // console.log("🚀 ~ loader ~ deps:", search)
    return queryClient.ensureInfiniteQueryData(titleBooksSearchOptions(search))
  },
})
