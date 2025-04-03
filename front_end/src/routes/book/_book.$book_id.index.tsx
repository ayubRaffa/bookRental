import Dialog from '@/components/dialogs/Dialog'
import { Section } from '@/components/Section'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useParams } from '@tanstack/react-router'
import { useState } from 'react'
import { FiBarChart, FiFileText, FiInfo } from 'react-icons/fi'
import { MdOutlineRateReview } from 'react-icons/md'
import BookStats from '@/ui/Charts'
import { format } from 'date-fns'
import { TbQuotes } from 'react-icons/tb'
import { ErrorC } from '@/components/errs/ErrorC'
import { BookDetailsOptions } from '@/lib/Queries/booksQueries'
import { t } from 'i18next'
import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../../../../utils/constants'


export const Route = createFileRoute('/book/_book/$book_id/')({
  component: C,
})

function C() {
  // const queryClient = useQueryClient()
  const { i18n: { language } } = useTranslation(["bookInfo"])
  const [showDialog, setShowDialog] = useState(false)

  const { book_id } = useParams({
    from: '/book/_book/$book_id',
    select(params) {
      return params
    },
  })
  const {
    data: { book },
  } = useSuspenseQuery(BookDetailsOptions(book_id))
  // console.log("🚀 ~ Component ~ book:", book)
  return (
    <div className="self-stretch">
      {book.details.description ? (
        <Section icon={<FiFileText />} title="description">
          <div className="px-4">
            <p
              className=""
              dangerouslySetInnerHTML={{
                __html: book.details.description.slice(0, 200),
              }}
            ></p>
            <button
              className="underline text-secondary"
              onClick={() => {
                setShowDialog(true)
              }}
            >
              <small>
                {
                  t('bookInfo:readMore')
                }
              </small>
            </button>
          </div>
        </Section>
      ) : (
        ''
      )}

      <Section background icon={<FiInfo />} title="details">
        <div className="grid grid-cols-3 gap-x-10 gap-y-2 px-4 py-">
          <div className="col-span-1">
            <small>
              {
                t('bookInfo:languages')
              }
            </small>
          </div>
          <div className="col-span-2">
            <Link
              to="/books/filter"
              search={{ inLang: [book.details.inLanguage] }}
            >
              <span className="border-b">{book.details.inLanguage}</span>
            </Link>
          </div>
          <div className="col-span-1">
            <small>isbn (isbn13)</small>
          </div>
          <div className="col-span-2">
            <span>{book.details.isbn || book.details.isbn || '__'}</span>
          </div>
          <div className="col-span-1">
            <small>
              {
                t('bookInfo:genres')
              }
            </small>
          </div>
          <div className="col-span-2 flex flex-wrap gap-x-2 gap-y-1">
            {/* <span>{new Intl.ListFormat("en", {
          style: 'long',
          type: 'conjunction',
        }).format(book.details.subGenres)}</span> */}
            {book.details.subGenres.map((g) => (
              <Link
                key={`details.subGenres.${g}`}
                to="/books/filter"
                search={{ subGenres: [g] }}
              >
                <span className="border-b">{g},</span>
              </Link>
            ))}
          </div>
          <div className="col-span-1">
            <small>
              {
                t('bookInfo:numOfPages')
              }
            </small>
          </div>
          <div className="col-span-2">
            <span>{book.details.numPages || '__'}</span>
          </div>
          <div className="col-span-1">
            <small>
              {
                t('bookInfo:releaseDate')
              }
            </small>
          </div>
          <div className="col-span-2">
            <span>
              {book.details.publicationTime
                ? format(
                  new Date(book.details.publicationTime),
                  'MMM do, yyyy',
                  { locale: LANGUAGES.find((e) => e.code === language)?.locale },
                )
                : '__'}
            </span>
          </div>
        </div>
      </Section>
      {book.details.reviewsCount && book.details.legacyId ? (
        <Link
          to={'/book/$book_id/reviews/$legacy_id'}
          params={{ book_id: book._id, legacy_id: book.details.legacyId }}
        >
          <Section
            to
            wrapped
            title={'reviews'}
            icon={<MdOutlineRateReview />}
          />
        </Link>
      ) : (
        ''
      )}
      <Section wrapped background title={t('bookInfo:sections.ratings')} icon={<FiBarChart />}>
        <BookStats ratings={book.details.work.statsRating} />
      </Section>
      {/* //todo quotes count > 0 */}
      {book.details.quotesUrl ? (
        <Link
          to={'/book/$book_id/quotes/$q_id'}
          params={{ book_id: book._id, q_id: book.details.quotesUrl }}
        >
          <Section to wrapped title={t("bookInfo:sections.quotes")} icon={<TbQuotes />} />
        </Link>
      ) : (
        <></>
      )}

      <Dialog title={t('bookInfo:sections.description')} show={showDialog} setShow={setShowDialog}>
        <p
          className=""
          dangerouslySetInnerHTML={{
            __html: book.details.description,
          }}
        ></p>
      </Dialog>
    </div>
  )
}
