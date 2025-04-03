import { Section } from '@/components/Section'
import { BookQuotesOptions } from '@/lib/Queries/booksQueries'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useParams } from '@tanstack/react-router'
import { TbQuotes } from 'react-icons/tb'
import { RiDoubleQuotesR, RiDoubleQuotesL } from 'react-icons/ri'
// import { ErrorC } from '@/components/errs/ErrorC'
import { t } from 'i18next'
export const Route = createFileRoute('/book/_book/$book_id/quotes/$q_id')({
  component: Component,
  loader({ context: { queryClient }, params }) {
    return queryClient.ensureQueryData(BookQuotesOptions(params.q_id))
  },
})

function Component() {
  const { q_id, book_id } = useParams({
    from: '/book/_book/$book_id/quotes/$q_id',
    select(params) {
      return params
    },
  })
  const { data } = useSuspenseQuery(BookQuotesOptions(q_id))
  return (
    <Section title={t('bookInfo:sections.quotes')} icon={<TbQuotes />} back={{ book_id }}>
      <div className={'flex flex-col items-stretch gap-6 '}>
        {data.map((e) => {
          return e.quote ? (
            <div
              key={`data_quotes_${e.quote?.substring(0, 15)}`}
              className={'flex flex-col border-b'}
            >
              <div className={'flex gap-1  pb-3'}>
                <RiDoubleQuotesL className={'size-3 shrink-0'} />
                <blockquote
                  dangerouslySetInnerHTML={{
                    __html: e.quote || '',
                  }}
                ></blockquote>
                <RiDoubleQuotesR className={'self-end size-3 shrink-0'} />
              </div>
              <small className={'self-end'}>{e.likeCount}
                {
                  t('bookInfo:likes')
                }
              </small>
            </div>
          ) : (
            <></>
          )
        })}
      </div>
    </Section>
  )
}
