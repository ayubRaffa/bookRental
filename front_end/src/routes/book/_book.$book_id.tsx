/* eslint-disable react-hooks/rules-of-hooks */
import { createFileRoute, Link } from '@tanstack/react-router'
import { BookDetailsOptions } from '../../lib/queriesOptions'
import { useSuspenseQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '@/ui/Error'
import { baseUrls } from '@/utils/variables'
import { FaStarHalf } from 'react-icons/fa'

export const Route = createFileRoute('/book/_Book/$book_id')({
  component: Game,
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
  },
})

function Game() {
  const book_id = Route.useParams().book_id
  const { data } = useSuspenseQuery(BookDetailsOptions(book_id))
  // console.log("🚀 ~ Game ~ data:", data.series)
  return (
    <>
      <div className="fixed flex gap-3 items-center h-24 bottom-0 inset-x-0 px-3 z-50 bg-primary [box-shadow:0_-4px_6px_#0000001a;]">
        <img src={baseUrls.imageUrl + data.details.imageUrl} alt="" className='h-20 rounded-lg' />
        <button className='basis-full bg-accent rounded-lg text-primary p-6'>
          <strong>send this book to my address</strong>
        </button>
      </div>
      <div className="relative flex flex-col items-center gap-4 ">
        {/* <div className="absolute blur-[200px]  -z-10 inset-0  bg-accent rounded-full translate-y-1/2 translate-x-1/2"></div> */}
        {/* <div className="absolute blur-[100px]  -z-10 inset-0 bg-accent rounded-full -translate-y-1/2 -translate-x-1/2"></div> */}
        <div className="border-2 border-background rounded-2xl overflow-hidden">
          <img
            src={baseUrls.imageUrl + data.details.imageUrl}
            alt=""
            className="w-full max-h-72 shadow-lg"
          />
        </div>
        <div className="flex flex-col gap-6 items-center  px-4">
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
              <div>
                <small>by</small>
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
          <div className="flex gap-6">
            {data.details.work.awardsWon.map(e => (
              <strong className='bg-destructive-foreground px-2 '>{e.name}</strong>
            ))}
          </div>
          <div className="">
            {data.isCopyAvailable}
          </div>
        </div>
      </div>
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


