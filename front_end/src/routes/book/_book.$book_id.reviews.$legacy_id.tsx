import Dialog from '@/components/dialogs/Dialog'
import { Section } from '@/components/Section'
import { BookReviewsOptions } from '@/lib/Queries/booksQueries'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useParams } from '@tanstack/react-router'
// /* //! */ // @ts-expect-error
import DOMPurify from 'dompurify'
import { t } from 'i18next'
import { useState } from 'react'
import { FaStar } from 'react-icons/fa'
import { MdOutlineRateReview } from 'react-icons/md'

export const Route = createFileRoute('/book/_book/$book_id/reviews/$legacy_id')(
  {
    component: Component,
    loader({ context: { queryClient }, params }) {
      return queryClient.ensureQueryData(BookReviewsOptions(params.legacy_id))
    },
  },
)

function Component() {
  const [UnFold, setUnFold] = useState<number>(0)

  const { legacy_id, book_id } = useParams({
    from: '/book/_book/$book_id/reviews/$legacy_id',
    select(params) {
      return params
    },
  })
  const { data } = useSuspenseQuery(BookReviewsOptions(legacy_id.toString()))

  // console.log("🚀 ~ Component ~ data:", data)
  return (
    <>
      <Section
        wrapped={false}
        back={{ book_id }}
        title={t('bookInfo:sections.reviews')}
        icon={<MdOutlineRateReview />}
      >
        <>
          {data?.map((e, i) => (
            <div className="rounded-md py-1 px-2 mx-2 my-6 bg- primary flex flex-col flex-wrap gap-x-2 border-b">
              <div className={"flex gap-2"}>
                <small>
                  {
                    t('bookInfo:review')
                  }
                </small>
                <small>{i + 1}</small>
              </div>
              <q
                className={`max-h-40 overflow-hidden `}
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(e.text),
                }}
              ></q>
              {e.text.length > 250 ? (
                <button
                  className="self-end"
                  onClick={() => {
                    setUnFold(i + 1)
                  }}
                >
                  <small className="underline">
                    {
                      t('bookInfo:readMore')
                    }
                  </small>
                </button>
              ) : (
                ''
              )}
              <div className="flex gap-2 items-center py-1">
                <FaStar className="fill-accent" />
                <span className="text-accent">{e.rating.toString()}</span>
                <small>({e.likeCount})</small>
              </div>
            </div>
          ))}
          {UnFold ? (
            <Dialog
              title={t('bookInfo:bookReview')}
              show={!!UnFold}
              setShowIndex={setUnFold}
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(data![UnFold - 1].text),
                }}
              ></div>
              <div className="flex gap-2 items-center py-1">
                <FaStar className="fill-accent" />
                <span className="text-accent">
                  {data![UnFold - 1].rating.toString()}
                </span>
                <small>({data![UnFold - 1].likeCount} like Count)</small>
              </div>
            </Dialog>
          ) : (
            ''
          )}
        </>
      </Section>
    </>
  )
}
