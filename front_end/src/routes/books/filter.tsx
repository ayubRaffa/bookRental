import { createFileRoute } from '@tanstack/react-router'
// import { type searchObject } from '../../../../utils/types'
// console.count("first")
//
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { FilteredBooksOptions } from '../../queries/options'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { searchObjectSchema } from '../../../../schema/queries'

export const Route = createFileRoute('/books/filter')({
  component: () => {
    const search = Route.useSearch()
    const { data } = useSuspenseInfiniteQuery(FilteredBooksOptions(search))
    console.log('🚀 ~ Route ~ data:', data)

    return <div>dsfdsfdsf</div>
  },
  validateSearch: zodSearchValidator(searchObjectSchema),
  loaderDeps({ search }) {
    return { search }
  },
  errorComponent: ({ error }) => {
    return <div>{error.message}</div>
  },
  loader({
    context: { queryClient },
    deps: { search },
  }) {
    // console.log("🚀 ~ loader ~ deps:", search)
    return queryClient.ensureInfiniteQueryData(FilteredBooksOptions(search))
  },
  onLeave(match) {
    console.log('🚀 ~ onLeave ~ match:', match)
  },
  onStay(match) {
    console.log('🚀 ~ onStay ~ match:', match)
  },
  onError(err) {
    console.log('🚀 ~ onError ~ err:', err)
  },
})
