// import { ContributorDetailsOptions } from '@/lib/queriesOptions'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useSearch } from '@tanstack/react-router'
import { ContributorDetailsOptions } from '../../lib/Queries/booksQueries'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { z } from 'zod'
import { Section } from '@/components/Section'
import { Fragment } from 'react'
import { BookArticle } from '@/ui/BookArticle'
import { FaBook, FaUserCircle } from 'react-icons/fa'
import { format, formatDate } from 'date-fns'
import { baseUrls, LANGUAGES } from '../../../../utils/constants'
import { useTranslation } from 'react-i18next'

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
  const { i18n: { language } } = useTranslation(["bookInfo"])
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
  // console.log("🚀 ~ Component ~ data:", data.info)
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
                  ? formatDate(
                    new Date(data.info?.birthDay),
                    'MMM do, yyyy',
                    {
                      locale: LANGUAGES.find((e) => (e.code === language))?.locale,
                    },
                  )
                  : '__'}{' '}
              </span>
            </div>
            <div className={'flex flex-col p-1 justify-between items-center '}>
              <small>death</small>
              <span>
                {data.info?.deathDate
                  ? format(
                    new Date(data.info?.deathDate),
                    'MMM do, yyyy',
                    {
                      locale: LANGUAGES.find((e) => (e.code === language))?.locale,
                    },
                  )
                  : '__'}
              </span>
            </div>
            <div className={'flex flex-col p-1 justify-between items-center '}>
              <small>website</small>
              <a className={'link inline underline underline-offset-2'} href={data.info?.website || '#'}>
                {data.info?.website ? (
                  <em>{data.info?.website.match(/.*?\.\w*\//)}</em>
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
