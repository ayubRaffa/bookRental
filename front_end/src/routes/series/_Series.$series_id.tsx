import { SeriesDetailsOptions } from '@/lib/queriesOptions'
import { baseUrls } from '@/utils/variables'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/series/_Series/$series_id')({
  component: Component,
  loader({ params, context: { queryClient } }) {
    return queryClient.ensureQueryData(SeriesDetailsOptions(params.series_id))
  },
  onError(err) {
    console.log('🚀 ~ onError ~ err:', err)
  },
  pendingComponent: () => {
    return <div>loading</div>
  },
})



function Component() {
  const series_id = Route.useParams().series_id
  const { data } = useSuspenseQuery(SeriesDetailsOptions(series_id))
  return (
    <div>
      {data.works &&
        data.works.map(e => (
          <img src={baseUrls.imageUrl + e.img} alt="" />
        ))
      }
      {data.books &&
        data.books.map(e => (
          <img src={baseUrls.imageUrl + e.details.imageUrl} alt="" />
        ))
      }
    </div>
  )
}