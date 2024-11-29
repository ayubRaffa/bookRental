import { createFileRoute, Link } from '@tanstack/react-router'
import { BookDetailsOptions } from '../../lib/queriesOptions'
import { useSuspenseQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '@/ui/Error'
import { baseUrls } from '@/utils/variables'
import { FaAward, FaMedal, FaShareAlt, FaTrophy } from 'react-icons/fa'
import { format } from 'date-fns'
import { FiBarChart, FiFileText, FiInfo } from 'react-icons/fi'
import { CiDeliveryTruck } from 'react-icons/ci'
import Dialog from '@/components/Dialog'
import { useState } from 'react'
import { IoBookmark } from 'react-icons/io5'
import { MdOutlineRateReview } from 'react-icons/md'
import Reviews from '@/ui/Reviews'
import { Section } from '@/components/Section'
import { LuCheckCircle, LuXCircle } from 'react-icons/lu'
import { Stars } from '@/ui/BookStars'
import BookStats from '@/ui/Charts'
import { TbBooks } from 'react-icons/tb'
import { book, contributor, series, copies } from '../../../../types'

export const Route = createFileRoute('/book/_book/$book_id')({
  component: Component,
  loader({ params, context: { queryClient } }) {
    return queryClient.ensureQueryData(BookDetailsOptions(params.book_id))
  },
  onError(err) {
    console.log('🚀 ~ onError ~ err:', err)
  },
  pendingComponent: () => {
    return <div>loading</div>
  },
  errorComponent({ error, reset }) {
    console.log('🚀 ~ errorComponent ~ error:', error)
    return <PostErrorComponent error={error} reset={reset} />
  },
})

function Component() {
  const book_id = Route.useParams().book_id
  const { data } = useSuspenseQuery(BookDetailsOptions(book_id))

  const [showDialog, setShowDialog] = useState(false)

  return (
    <>
      <div className="fixed flex gap-3 items-center  bottom-6 left-6  z-50  [box-shadow:0_-4px_6px_#0000001a;]">
        <button className="w-32 basis-full bg-accen t rounded-lg bg-primary">
          <strong>send </strong>
          <CiDeliveryTruck className="size-8" />
        </button>
      </div>
      <button></button>
      <div className="relative  f lex flex-col flex-wrap items-center gap-x-4 mb-20">
        {/* <div className="absolute blur-[200px]  -z-10 inset-0  bg-accent rounded-full translate-y-1/2 translate-x-1/2"></div> */}
        {/* <div className="absolute blur-[100px]  -z-10 inset-0 bg-for rounded-full -translate-y-1/2 -translate-x-1/2"></div> */}
        {/* <div className="border-2 border-background rounded-2xl overflow-hidden">
          <img
            src={baseUrls.imageUrl + data.details.imageUrl}
            alt=""
            className="w-full max-h-72 shadow-lg"
          />

        </div> */}
        <div className="flex gap-1 items-center justify-center">
          {data.isCopyAvailable ? (
            <>
              <span className="text-accent">available</span>
              <LuCheckCircle className="text-accent  size-5" />
            </>
          ) : (
            <>
              <span className="text-destructive">currently unavailable</span>
              <LuXCircle className="text-destructive  size-5" />
            </>
          )}
        </div>
        <div className="relative my-4 mx-auto w-40 md:w-52 lg:w-64">

          <img
            className=" max-h-96  w-full rounded-r-lg h-full shadow-lg shadow-secondary "
            src={`${baseUrls.imageUrl}${data.details.imageUrl}`}
            alt={data.details.title}
          // sizes="(max-width:680px) 90vw, 33vw"
          />
          <div className="absolute top-0 left-0.5 bottom-0 right-[97%] bg-white z-10 mix-blend-overlay"></div>
          <div className="absolute right-full  bottom-1 px-2 rounded-full">
            <div className="h-full flex flex-col gap-4 items-center justify-center">
              <button>
                <IoBookmark className="text-accent-light size-5" />
              </button>
              <button>
                <FaShareAlt className="text-accent-light size-5" />
              </button>
            </div>
          </div>

        </div>
        <div className="flex flex-col gap-10 items-center  px-4">
          <div className="flex flex-col gap-4 items-center  px-4">
            <div className="text-center">
              <h5 className="font-thin">{data?.series[0]?.title}</h5>
              <h2 className="font-bold">{data.details.title}</h2>
              <div>
                <small>by</small>
                <Link
                  to="/Contributor/$Cont_id"
                  params={{
                    Cont_id: data.primaryContributor[0]._id.toString(),
                  }}
                  className="underline underline-offset-2 px-1"
                >
                  <small className="font-thin">
                    {data.primaryContributor[0].name}
                  </small>
                </Link>
                <small className="font-thin">
                  ({data.primaryContributor[0].role})
                </small>
              </div>
              {data?.secondaryContributors.map((e) => (
                <div key={`secondaryContributors_${e._id}`}>
                  {/* <small>and</small> */}
                  <Link
                    to="/Contributor/$Cont_id"
                    params={{ Cont_id: e._id.toString() }}
                    className="underline underline-offset-2 px-1"
                  >
                    <small className="font-thin">{e.name}</small>
                  </Link>
                  <small className="font-thin">({e.role})</small>
                </div>
              ))}
            </div>
            <div className="flex gap-2 items-center">
              <Stars r={data.details.work.statsRating.averageRating} />
              <small>
                {Intl.NumberFormat('en', {
                  maximumSignificantDigits: 3,
                }).format(data.details.work.statsRating.ratingsCount)}{' '}
                ratings
              </small>
              {/* <div>{data.isCopyAvailable ? (
                <span className='text-accent'>available</span>
              ) : (
                <span className='text-destructive'>not available</span>
              )}</div> */}
              -
              <small>
                {Intl.NumberFormat('en', {
                  maximumSignificantDigits: 3,
                }).format(data.details.reviewsCount)}{' '}
                reviews
              </small>
            </div>
            {data.series.map((e) => (
              <div key={`data.series.${e._id}`} className="flex flex-col md:flex-row gap-2 items-end">
                {/* <small>the book number 2 in the series:</small> */}
                <div className="flex gap-2 items-end">
                  <TbBooks />
                  <Link
                    className="underline"
                    to="/series/$series_id"
                    params={{ series_id: e._id }}
                  >
                    <span>{e.title}</span>
                  </Link>
                  <small className="px-1">({e.worksLength} books) </small>
                </div>
              </div>
            ))}
          </div>
          {/* <CiTrophy className='fill-amber-600' /> */}
          {/* // ! awards */}
          {/* <small>{data.details.work.originalTitle}</small> */}
          <Awards awards={data.details.work.awardsWon} />
          <div className="self-stretch">
            {data.details.description ? (
              <Section icon={<FiFileText />} title="description">
                <div className="px-4">
                  <p
                    className=""
                    dangerouslySetInnerHTML={{
                      __html: data.details.description.slice(0, 200),
                    }}
                  ></p>
                  <button
                    className="underline text-secondary"
                    onClick={() => {
                      setShowDialog(true)
                    }}
                  >
                    <small>read more</small>
                  </button>
                </div>
              </Section>
            ) : (
              ''
            )}
            <Section background="bg-primary" icon={<FiInfo />} title="details">
              <div className="grid grid-cols-3 gap-x-10 gap-y-2 px-4 py-">
                <div className="col-span-1">
                  <small>language</small>
                </div>
                <div className="col-span-2">
                  <Link
                    to="/books/filter"
                    search={{ inLang: [data.details.inLanguage] }}
                  >
                    <span className="border-b">{data.details.inLanguage}</span>
                  </Link>
                </div>
                <div className="col-span-1">
                  <small>isbn (isbn13)</small>
                </div>
                <div className="col-span-2">
                  <span>{data.details.isbn || data.details.isbn || '__'}</span>
                </div>
                <div className="col-span-1">
                  <small>genres</small>
                </div>
                <div className="col-span-2 flex flex-wrap gap-x-2 gap-y-1">
                  {/* <span>{new Intl.ListFormat("en", {
                    style: 'long',
                    type: 'conjunction',
                  }).format(data.details.subGenres)}</span> */}
                  {data.details.subGenres.map((g) => (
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
                  <small>number of pages</small>
                </div>
                <div className="col-span-2">
                  <span>{data.details.numPages || '__'}</span>
                </div>
                <div className="col-span-1">
                  <small>publication date</small>
                </div>
                <div className="col-span-2">
                  <span>
                    {data.details.publicationTime
                      ? format(
                        new Date(data.details.publicationTime),
                        'MMM do, yyyy',
                        // { locale: locals[language === 'ar' ? 'ar' : language === 'fr' ? 'fr' : 'en'] },
                      )
                      : '__'}
                  </span>
                </div>
              </div>
            </Section>
            {data.details.reviewsCount && data.details.legacyId ? (
              <Section wrapped title="reviews" icon={<MdOutlineRateReview />}>
                <Reviews id={data.details.legacyId} />
              </Section>
            ) : (
              ''
            )}
            <Section
              background="bg-primary"
              title="ratings"
              icon={<FiBarChart />}
            >
              <BookStats ratings={data.details.work.statsRating} />
            </Section>
          </div>
        </div>
      </div>
      <Dialog title="description" show={showDialog} setShow={setShowDialog}>
        <p
          className=""
          dangerouslySetInnerHTML={{
            __html: data.details.description,
          }}
        ></p>
      </Dialog>
    </>
  )
}


function Awards({ awards }: { awards: book["details"]["work"]["awardsWon"] }) {
  console.log("🚀 ~ Awards ~ awards:", awards)
  const [Sh, setSh] = useState(false)
  const sortedAwards = awards.sort((a, b) => {
    return b.awardedAt - a.awardedAt
  })

  return (
    <div className="flex items-stretch gap-x-12 gap-y-4 flex-wrap px-2 ">
      {sortedAwards.map((e, i) => {
        if (!Sh && i > 4) return (<></>); else return (
          <div
            key={`details.work.awardsWon_${e.name}`}
            className="py-1 flex-col flex justify-between gap-2 border-b border-border px-2 rounded-md"
          >
            <small className="text-xs">
              {e.awardedAt
                ? format(
                  new Date(e.awardedAt),
                  'yyyy',
                  // { locale: locals[language === 'ar' ? 'ar' : language === 'fr' ? 'fr' : 'en'] },
                )
                : '__'}
            </small>
            <div className="flex gap-1">
              <span>{e.category}</span>
              <small className="text-xs">({e.name})</small>
            </div>
            <div className="flex gap-1 text-teint">
              {e.designation === 'NOMINEE' ? (
                <FaAward className="fill-teint-light" />
              ) : e.designation === 'WINNER' ? (
                <FaTrophy className="fill-teint-light" />
              ) : (
                <FaMedal className="fill-teint-light" />
              )}
              <span>{e.designation}</span>
            </div>
          </div>
        )
      })}
      <button className={` underline ${awards.length < 4 ? 'hidden' : ''}`} onClick={() => {
        setSh(e => !e)
      }}>
        <small>
          {Sh ? '...show less' : 'show more...'}
        </small>
      </button>
    </div>
  )
}