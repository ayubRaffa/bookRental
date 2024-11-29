// import { ContributorDetailsOptions } from '@/lib/queriesOptions'
// import { baseUrls } from '@/utils/variables'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useSearch } from '@tanstack/react-router'
import { ContributorDetailsOptions } from '../../lib/queriesOptions'
import { baseUrls } from '../../utils/variables'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { z } from 'zod'
import { Section } from '@/components/Section'
import { TbBooks, TbWriting } from 'react-icons/tb'
import { Fragment } from 'react'
import { BookArticle } from '@/ui/BookArticle'

export const Route = createFileRoute('/Contributor/_Cont/$Cont_id')({
  component: Component,
  validateSearch: zodSearchValidator(z.object({ legacyId: z.string().optional() })),
  loaderDeps({ search }) {
    return { legacyId: search.legacyId }
  },
  loader({ params, context: { queryClient }, deps: { legacyId } }) {
    return queryClient.ensureQueryData(ContributorDetailsOptions(params.Cont_id, legacyId))
  },
  onError(err) {
    console.log('🚀 ~ onError ~ err:', err)
  },
  pendingComponent: () => {
    return <div>loading</div>
  },
})


function Component() {
  const Cont_id = Route.useParams().Cont_id
  const legacyId = useSearch({
    from: "/Contributor/_Cont/$Cont_id", select(search) {
      return search.legacyId
    }
  })

  const { data } = useSuspenseQuery(ContributorDetailsOptions(Cont_id, legacyId))
  console.log("🚀 ~ Component ~ data:", data)
  return (
    <div>
      <div className={"flex gap-2 items-baseline py-1"}>
        <h3>{data.name} </h3>
        <small>({data.role})</small>
      </div>
      <div className={"flex gap-2 items-center"}>
        <span>{data.booksContributed.length}</span>
        <small>books Contributed</small>
        <span>.</span>
        <span>{data.booksWritten.length}</span>
        <small>books Written</small>
      </div>
      <p>{data.info?.bio}</p>
      <Section title='books'
        icon={<TbWriting className="opacity-50" />}
      >

        <div className='articlesContainer'>
          {data.booksWritten.concat(data.booksContributed).map(e => (
            <Fragment key={`data.books.${e._id}`}>
              <BookArticle book={e} contributor={{
                _id: data._id,
                name: data.name,
                role: data.role,
                // legacyId:
              }} />
            </Fragment>
          ))}
        </div>
      </Section>
      {/* <Section title='all series books'
        icon={<TbBooks className="opacity-50" />}
      >
        {data.works.map(e => (
          <div key={`data.books.${e.legacyId}`} className="flex gap-3 my-2">
            <img src={baseUrls.imageUrl + e.img} alt="" className=' w-11' />
            <div className='flex flex-col justify-around'>
              <strong>{e.name}</strong>
              {legacyIds.includes(e.legacyId) ? (<></>) : (
                <button>
                  <b className={"underline rounded-md text-accent px-2 py-0.5"}>
                    request this book!
                  </b>
                </button>
              )}
            </div>
          </div>
        ))}
      </Section > */}
    </div >
  )
}