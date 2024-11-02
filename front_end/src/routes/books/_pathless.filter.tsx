import { createFileRoute, useParams, useSearch } from '@tanstack/react-router'
import { type searchObject } from '../../../../server/utils/types'
import { searchObjectSchema } from '../../../../server/utils/Schema'
// console.count("first")
// console.log("🚀 ~ searchObjectSchema:", searchObjectSchema)
//
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { FilteredBooksOptions } from '../../queries/options'
import { useSuspenseInfiniteQuery, useSuspenseQuery } from '@tanstack/react-query'

// const Options = FilteredBooksOptions({
//   sortBy: "rating",
//   copyCondition: [], format: [], inLang: [], isCopyAvailable: false, primaryGenres: [], subGenres: [], value_level: 1

// } as searchObject)

export const Route = createFileRoute('/books/_pathless/filter')({
  component: () => {
    const search = Route.useSearch()
    const { data } = useSuspenseInfiniteQuery(FilteredBooksOptions(search))
    console.log("🚀 ~ Route ~ data:", data)

    return (
      <div>dsfdsfdsf</div>
    )
  },
  validateSearch: zodSearchValidator(searchObjectSchema),
  loaderDeps(opts) {
    return opts
  },
  errorComponent: ({ error }) => {
    return (
      <div>{error.message}</div>
    )
  },
  loader({ context: { queryClient }, deps: { search }, params, location, preload, route }) {
    // console.log("🚀 ~ loader ~ deps:", search)
    return queryClient.ensureInfiniteQueryData(FilteredBooksOptions(search))

  },
  onLeave(match) {
    console.log("🚀 ~ onLeave ~ match:", match)
  },
  onStay(match) {
    console.log("🚀 ~ onStay ~ match:", match)
  },
  onError(err) {
    console.log("🚀 ~ onError ~ err:", err)

  },
})
