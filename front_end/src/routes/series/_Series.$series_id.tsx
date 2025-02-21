import { ReadNow } from '@/components/CTA'
import { Section } from '@/components/Section'
import { SeriesDetailsOptions } from '@/lib/Queries/booksQueries'
import { BookArticle } from '@/ui/BookArticle'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { Fragment } from 'react'
import { FaBookOpen } from 'react-icons/fa'
import { TbBooks } from 'react-icons/tb'
import { baseUrls } from '../../../../utils/constants'

export const Route = createFileRoute('/series/_series/$series_id')({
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

  const legacyIds = data.books.map((e) => {
    return e.details.legacyId
  })
  return (
    <div>
      <div className={"flex gap-2 items-baseline py-1"}>
        <h3>{data.title} </h3>
        <small>(series)</small>
      </div>
      <div className={"flex gap-2 items-center"}>
        <span>{data.works.length}</span>
        <small>total books</small>
        <span>.</span>
        <span>{data.books.length}</span>
        <small>is(are) currently for rent</small>
      </div>
      <p>{data.desc}</p>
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
      <Section title='all series books'
        icon={<TbBooks className="opacity-50" />}
      >
        <div className={"flex flex-col sm:flex-row flex-wrap gap-x-4 gap-y-2"}>
          {data.works.map(e => (
            <div key={`data.books.${e.legacyId}`} className="flex gap-3 my-2 bg-primary-foreground hover:bg-primary rounded">
              <img src={baseUrls.imageUrl + e.img} alt="" className=' w-11' />
              <div className='flex flex-col justify-around'>
                <strong>{e.name}</strong>
                {legacyIds.includes(e.legacyId) ? (
                  <ReadNow
                    _id={data.books.find(c => c.details.legacyId === e.legacyId)?._id}
                    bookAvailable={data.books.find(c => c.details.legacyId === e.legacyId)?.isCopyAvailable as boolean} />
                ) : (
                  /* //todo request book */
                  <button disabled >
                    <b className={"underline  rounded-md text-accent px-2 py-0.5"}>
                      request this book!
                    </b>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section >
    </div >
  )

}