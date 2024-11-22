/* eslint-disable react-hooks/rules-of-hooks */
import { createFileRoute, Link } from '@tanstack/react-router'
import { BookDetailsOptions } from '../../lib/queriesOptions'
import { useSuspenseQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '@/ui/Error'
import { baseUrls } from '@/utils/variables'
import { FaAward, FaMedal, FaShareAlt, FaTrophy } from 'react-icons/fa'
import { format } from 'date-fns'
import { FiFileText, FiInfo } from 'react-icons/fi'
import { CiDeliveryTruck } from 'react-icons/ci'
import Dialog from '@/components/Dialog'
import { useState } from 'react'
import { IoBookmark } from 'react-icons/io5'
import { MdOutlineRateReview } from "react-icons/md";
import Reviews from '@/ui/Reviews'
import { Section } from '@/components/Section'
import { LuCheckCircle, LuXCircle } from 'react-icons/lu'

export const Route = createFileRoute('/book/_Book/$book_id')({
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
  pendingMinMs: 500,
  pendingMs: 500,
  errorComponent({ error, reset }) {
    console.log('🚀 ~ errorComponent ~ error:', error)
    return <PostErrorComponent error={error} reset={reset} />
  }
})

function Component() {
  const book_id = Route.useParams().book_id
  const { data } = useSuspenseQuery(BookDetailsOptions(book_id))


  const [showDialog, setShowDialog] = useState(false)

  return (
    <>
      <div className="fixed flex gap-3 items-center  bottom-6 left-6  z-50  [box-shado w:0_-4px_6px_#0000001a;]">
        {/* <img src={baseUrls.imageUrl + data.details.imageUrl} alt="" className='h-20 rounded-lg' /> */}
        <button className='w-32 basis-full bg-accen t rounded-lg bg-primary'>
          <strong>send </strong>
          <CiDeliveryTruck className='size-8' />
        </button>
      </div>
      <button>

      </button>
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
                <IoBookmark className='text-accent-light size-5' />
              </button>
              <button>
                <FaShareAlt className='text-accent-light size-5' />
              </button>

            </div>
          </div>
          <div className="absolute -right-0 -top-6 w- 16 h -16  px-2 rounded-full">
            <div className='flex gap-1 items-center '>
              {data.isCopyAvailable ? (
                <>
                  <span className='text-accent'>
                    available
                  </span>
                  <LuCheckCircle className='text-accent  size-5' />
                </>
              ) : (
                <>
                  <span className='text-destructive'>
                    unavailable now
                  </span>
                  <LuXCircle className='text-destructive  size-5' />
                </>)}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-10 items-center  px-4">
          <div className='flex flex-col gap-4 items-center  px-4'>
            <div className='text-center'>
              <h5 className='font-thin'>{data?.series[0]?.title}</h5>
              <h2 className="font-bold">{data.details.title}</h2>
              <div>
                <small>by</small>
                <Link
                  to='/Contributor/$Cont_id'
                  params={{ Cont_id: data.primaryContributor[0]._id.toString() }}
                  className='underline underline-offset-2 px-1'
                >
                  <small className='font-thin'>{data.primaryContributor[0].name}</small>
                </Link>
                <small className='font-thin'>({data.primaryContributor[0].role})</small>
              </div>
              {data?.secondaryContributors.map(e => (
                <div key={`secondaryContributors_${e._id}`}>
                  {/* <small>and</small> */}
                  <Link
                    to='/Contributor/$Cont_id'
                    params={{ Cont_id: e._id.toString() }}
                    className='underline underline-offset-2 px-1'
                  >
                    <small className='font-thin'>{e.name}</small>
                  </Link>
                  <small className='font-thin'>({e.role})</small>
                </div>
              ))}
            </div>
            <div className='flex gap-2 items-center'>
              <Stars r={data.details.work.statsRating.averageRating} />
              <small>{data.details.work.statsRating.ratingsCount} ratings </small>
              {/* <div>{data.isCopyAvailable ? (
                <span className='text-accent'>available</span>
              ) : (
                <span className='text-destructive'>not available</span>
              )}</div> */}
              -
              <small>{data.details.reviewsCount} reviews</small>
            </div>
          </div>
          {/* <CiTrophy className='fill-amber-600' /> */}
          {/* // ! awards */}
          <div className="flex items-stretch gap-6 flex-wrap">
            {data.details.work.awardsWon.map(e => (
              <div
                key={`details.work.awardsWon_${e.name}`}
                className='py-1 flex-col flex justify-between gap-2 border-b border-border px-2 rounded-md'>
                <div className="flex gap-1">
                  <span>{e.category}</span>
                  <small className='text-xs'>({e.name})</small>
                </div>
                <div className='flex gap-1 text-teint'>
                  {e.designation === "NOMINEE" ? (
                    <FaAward className='fill-teint-light' />
                  ) : e.designation === "WINNER" ? (
                    <FaTrophy className='fill-teint-light' />
                  ) : (
                    <FaMedal className='fill-teint-light' />
                  )}
                  <span>{e.designation}</span>
                </div>

              </div>
            ))}

          </div>
          <div className='self-stretch'>
            {data.details.description ? <Section icon={
              <FiFileText />
            } title='description'>
              <div className='px-4'>
                <p className='' dangerouslySetInnerHTML={{
                  __html: data.details.description.slice(0, 200)
                }} ></p>
                <button className='underline text-secondary' onClick={() => {
                  setShowDialog(true)
                }} >
                  <small>read more</small>
                </button>
              </div>
            </Section> : ''}
            <Section sectionStyle='bg-primary' icon={
              <FiInfo />
            } title='details'>
              <div className="grid grid-cols-3 gap-x-10 gap-y-2 px-4 py-">
                <div className="col-span-1">
                  <small>language</small>
                </div>
                <div className="col-span-2">
                  <Link to='/books/filter' search={{ inLang: [data.details.inLanguage] }}>
                    <span className='border-b'>
                      {data.details.inLanguage}
                    </span>
                  </Link>
                </div>
                <div className="col-span-1">
                  <small>isbn (isbn13)</small>
                </div>
                <div className="col-span-2">
                  <span>{data.details.isbn || data.details.isbn || "__"}</span>
                </div>
                <div className="col-span-1">
                  <small>genres</small>
                </div>
                <div className="col-span-2 flex flex-wrap gap-x-2 gap-y-1">
                  {/* <span>{new Intl.ListFormat("en", {
                    style: 'long',
                    type: 'conjunction',
                  }).format(data.details.subGenres)}</span> */}
                  {data.details.subGenres.map(g => (
                    <Link to='/books/filter' search={{ subGenres: [g] }} >
                      <span className='border-b'>{g},</span>
                    </Link>
                  ))}
                  <Link>
                    { }
                  </Link>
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
                    {data.details.publicationTime ? format(
                      new Date(data.details.publicationTime),
                      'MMM do, yyyy',
                      // { locale: locals[language === 'ar' ? 'ar' : language === 'fr' ? 'fr' : 'en'] },
                    ) : '__'}
                  </span>
                </div>
              </div>
            </Section>
            {data.details.reviewsCount ? (
              <Section wrapped title='reviews' icon={
                <MdOutlineRateReview />
              }>
                <Reviews id={data.details.LegacyId} />
              </Section>
            ) : ''}
          </div>

        </div>
      </div >
      <Dialog title="description" show={showDialog} setShow={setShowDialog} >
        <p className='' dangerouslySetInnerHTML={{
          __html: data.details.description
        }} ></p>
      </Dialog>
    </>
  )
}



function Stars({ r = 0 }: { r: number }) {
  return (
    <div dangerouslySetInnerHTML={{
      __html: `
<div>
  <svg style="width: 0; height: 0;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <defs>
      <mask id="half">
        <rect x="0" y="0" width="32" height="32" fill="white" />
        <rect x="50%" y="0" width="32" height="32" fill="#191919" />
      </mask>

      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" id="star">
        <path d="M31.547 12a.848.848 0 00-.677-.577l-9.427-1.376-4.224-8.532a.847.847 0 00-1.516 0l-4.218 8.534-9.427 1.355a.847.847 0 00-.467 1.467l6.823 6.664-1.612 9.375a.847.847 0 001.23.893l8.428-4.434 8.432 4.432a.847.847 0 001.229-.894l-1.615-9.373 6.822-6.665a.845.845 0 00.214-.869z" />
      </symbol>
    </defs>
  </svg>
  <svg style="width: 0; height: 0;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <defs>
      <mask id="all">
        <rect x="0" y="0" width="32" height="32" fill="white" />
        <rect x="0%" y="0" width="32" height="32" fill="#191919" />
      </mask>

      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" id="star">
        <path d="M31.547 12a.848.848 0 00-.677-.577l-9.427-1.376-4.224-8.532a.847.847 0 00-1.516 0l-4.218 8.534-9.427 1.355a.847.847 0 00-.467 1.467l6.823 6.664-1.612 9.375a.847.847 0 001.23.893l8.428-4.434 8.432 4.432a.847.847 0 001.229-.894l-1.615-9.373 6.822-6.665a.845.845 0 00.214-.869z" />
      </symbol>
    </defs>
  </svg>
</div>

<p class="star-rating" aria-label="4.5 stars out of 5">
  <svg class="c-star active" width="32" height="32" viewBox="0 0 32 32">
    <use xlink:href="#star" mask=url("${r >= 1 ? '#' : r > 0.5 ? '#half' : '#all'}")></use>
  </svg>
  <svg class="c-star active" width="32" height="32" viewBox="0 0 32 32">
    <use xlink:href="#star" mask=url("${r >= 2 ? '#' : r >= 1.5 ? '#half' : '#all'}")></use>
  </svg>
  <svg class="c-star active" width="32" height="32" viewBox="0 0 32 32">
    <use xlink:href="#star" mask=url("${r >= 3 ? '#' : r >= 2.5 ? '#half' : '#all'}")></use>
  </svg>
  <svg class="c-star active" width="32" height="32" viewBox="0 0 32 32">
    <use xlink:href="#star" mask=url("${r >= 4 ? '#' : r >= 3.5 ? '#half' : '#all'}")></use>
  </svg>
  <svg class="c-star active" width="32" height="32" viewBox="0 0 32 32">
    <use xlink:href="#star" mask=url("${r >= 5 ? '#' : r >= 4.5 ? '#half' : '#all'}")></use>
  </svg>
</p>
      `
    }}>



    </div>
  )
}


