// import { ContributorDetailsOptions } from '@/lib/queriesOptions'
// import { baseUrls } from '@/utils/variables'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useSearch } from '@tanstack/react-router'
import { ContributorDetailsOptions } from '../../lib/bookQueriesOptions'
import { baseUrls } from '../../utils/variables'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { z } from 'zod'
import { Section } from '@/components/Section'
import { TbBooks, TbWriting } from 'react-icons/tb'
import { Fragment } from 'react'
import { BookArticle } from '@/ui/BookArticle'
import { FaBook, FaUserCircle } from 'react-icons/fa'
import { format } from 'date-fns'

export const Route = createFileRoute('/Contributor/_contributor/$Cont_id')({
  component: Component,
  validateSearch: zodSearchValidator(
    z.object({ legacyId: z.string().optional() }),
  ),
  loaderDeps({ search }) {
    return { legacyId: search.legacyId }
  },
  loader({ params, context: { queryClient }, deps: { legacyId } }) {
    return queryClient.ensureQueryData(
      ContributorDetailsOptions(params.Cont_id, legacyId),
    )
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
    from: '/Contributor/_contributor/$Cont_id',
    select(search) {
      return search.legacyId
    },
  })

  const { data } = useSuspenseQuery(
    ContributorDetailsOptions(Cont_id, legacyId),
  )
  return (
    <>
      <div className={'flex flex-col gap-6 items-center'}>
        <div className={'flex items-center flex-col'}>
          <img
            src={`${baseUrls.profileImageUrl}${data.profileImageUrl}`}
            className={'size-52 rounded-md shadow-lg shadow-secondary'}
            alt=""
          />
          <h3>{data.name} </h3>
          <div className={'flex gap-2 items-center'}>
            <span>{data.booksContributed.length}</span>
            <small>books available</small>
            <span>.</span>
            {/* //todo books written */}
            <span>{data.booksContributed.length}</span>
            <small>books Contributed</small>
          </div>
          <div className="py-3">
            <div className={'flex flex-col p-1 justify-between items-center '}>
              <small>born</small>
              <span>
                {data.info?.birthDay
                  ? format(
                      new Date(data.info?.birthDay),
                      'MMM do, yyyy',
                      // { locale: locals[language === 'ar' ? 'ar' : language === 'fr' ? 'fr' : 'en'] },
                    )
                  : '__'}{' '}
              </span>
            </div>
            <div className={'flex flex-col p-1 justify-between items-center '}>
              <small>death</small>
              <span>
                {data.booksContributed.length
                  ? format(
                      new Date(data.booksContributed.length),
                      'MMM do, yyyy',
                      // { locale: locals[language === 'ar' ? 'ar' : language === 'fr' ? 'fr' : 'en'] },
                    )
                  : '__'}
              </span>
            </div>
            <div className={'flex flex-col p-1 justify-between items-center '}>
              <small>website</small>
              <a className={'link inline'} href={data.info?.website || '#'}>
                {data.info?.website ? (
                  <span>{data.info?.website}</span>
                ) : (
                  <>__</>
                )}
              </a>
            </div>
          </div>
        </div>
        <p
          dangerouslySetInnerHTML={{
            __html: data.info?.bio || '',
          }}
        ></p>
      </div>
      <Section title="books available" icon={<FaBook className="opacity-50" />}>
        <div className="articlesContainer">
          {data.booksContributed.map((e) => (
            <Fragment key={`data.books.${e._id}`}>
              <BookArticle book={e} contributor_id={data._id} />
            </Fragment>
          ))}
        </div>
      </Section>
    </>
  )
}
