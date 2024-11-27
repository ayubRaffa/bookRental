import { Section } from '@/components/Section'
import { SeriesDetailsOptions } from '@/lib/queriesOptions'
import { BookArticle } from '@/ui/BookArticle'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { Fragment } from 'react'
import { FaBookOpen } from 'react-icons/fa'

export const Route = createFileRoute('/series/_series/$series_id')({
  component: () => {
    const series_id = Route.useParams().series_id
    const { data } = useSuspenseQuery(SeriesDetailsOptions(series_id))
    return (
      <div>
        <h4>{data.title} </h4>
        <Section title='books'
          icon={<FaBookOpen className="opacity-50" />}
        >
          <div className='articlesContainer'>
            {data.books.map(e => (
              <Fragment key={`data.books.${e._id}`}>
                <BookArticle book={e} />
              </Fragment>
            ))}
          </div>
        </Section>
      </div>
    )
  },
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
