import { ReadNow } from '@/components/CTA'
import { BookDetailsOptions, SimilarBookOptions } from '@/lib/Queries/booksQueries'
import { Awards } from '@/ui/Awards'
import { Stars } from '@/ui/BookStars'
import { ErrorC } from '@/components/errs/ErrorC'
import { useMutation, useQueries, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, Outlet, useMatchRoute, useRouteContext, useRouter, useRouterState } from '@tanstack/react-router'
import { FaShareAlt } from 'react-icons/fa'
import { IoBookmark, IoBookmarkOutline } from 'react-icons/io5'
import { LuCheckCircle } from 'react-icons/lu'
import { TbBooks } from 'react-icons/tb'
import { baseUrls } from '../../../../utils/constants'
import { useQuery } from '@tanstack/react-query'
import { SimilarBooks } from '@/ui/SimilarBooks'
import { FacebookShareButton, WhatsappShareButton } from 'react-share'
import { newUserData } from '@/lib/user'
import { removeBookFn, saveBookFn } from '@/lib/userQueries/userMutateOptions'
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import Dialog from '@/components/dialogs/Dialog'
import { useMemo } from 'react'

export const Route = createFileRoute('/book/_book/$book_id')({
  component: C,
  loader({ params, context: { queryClient } }) {
    return queryClient.ensureQueryData(BookDetailsOptions(params.book_id))
  }
})

function C() {
  const book_id = Route.useParams().book_id
  // const user = useRouteContext({
  //   from: "__root__", select(search) {
  //     return search.userState[0]
  //   },
  // })
  const {
    data: { book, contributors },
  } = useSuspenseQuery(BookDetailsOptions(book_id))

  const location = useRouterState({
    select(state) {
      return state.location
    },
  })

  return (
    <>
      <div className="relative  flex flex-col lg:flex- row flex-wrap lg:items-start items-center gap-x-4 mb-20 pt-6">
        {/* <div className="absolute blur-[200px]  -z-10 inset-0  bg-accent rounded-full translate-y-1/2 translate-x-1/2"></div> */}
        {/* <div className="absolute blur-[100px]  -z-10 inset-0 bg-for rounded-full -translate-y-1/2 -translate-x-1/2"></div> */}
        {/* <div className="border-2 border-background rounded-2xl overflow-hidden">
          <img
            src={baseUrls.imageUrl + data.details.imageUrl}
            alt=""
            className="w-full max-h-72 shadow-lg"
          />

        </div> */}
        <div className={"basis-1/2 grow flex flex-col lg:flex-row self-center"}>
          <div>
            <div className="flex gap-1 items-center justify-center">
              <ReadNow _id={book._id} bookAvailable={book.isCopyAvailable} />
            </div>
            <div className="relative my-4 mx-auto w-40 md:w-52 lg:w-64">
              <img
                className=" max-h-96  w-full rounded-r-lg h-full shadow-lg shadow-secondary "
                src={`${baseUrls.imageUrl}${book.details?.imageUrl}`}
                alt={book.details.title}
              // sizes="(max-width:680px) 90vw, 33vw"
              />
              <div className="absolute top-0 left-0.5 bottom-0 right-[97%] bg-white z-10 mix-blend-overlay"></div>
              <div className="absolute right-full  bottom-1 px-2 rounded-full">
                <div className="h-full flex flex-col gap-6 items-center justify-center">
                  <BookMark book_id={book_id} />
                  <WhatsappShareButton
                    title={`hey! i found this great book: __${book.details.title}__ check it out`}
                    url={location.href}
                  >
                    <FaShareAlt className=" mx-1 text-accent-light size-5 hover:scale-105" />
                  </WhatsappShareButton>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-10 items-center  px-4">
            <div className="flex flex-col gap-4 items-center  px-4">
              <div className="text-center">
                <h5 className="font-thin">{book.series[0]?.title}</h5>
                <h2 className="font-bold">{book.details.title}</h2>
                {contributors.map((e, i) => (
                  <div key={`secondaryContributors_${e.details[0]._id}`}>
                    {i === 0 ? <small>by</small> : <small>and</small>}
                    <Link
                      to="/Contributor/$Cont_id"
                      params={{ Cont_id: e.details[0]._id.toString() }}
                      search={{ legacyId: e.details[0].legacyId ?? undefined }}
                      className="underline underline-offset-2 px-1"
                    >
                      <small className="font-thin">{e.details[0].name}</small>
                    </Link>
                    <small className="font-thin">({e.role})</small>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 items-center">
                <Stars r={book.details.work.statsRating.averageRating} />
                <small>
                  {Intl.NumberFormat('en', {
                    maximumSignificantDigits: 3,
                  }).format(book.details.work.statsRating.ratingsCount)}{' '}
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
                  }).format(book.details.reviewsCount)}{' '}
                  reviews
                </small>
              </div>
              {book.series.map((e) => (
                <div
                  key={`book.series.${e._id}`}
                  className="flex flex-col md:flex-row gap-2 items-end"
                >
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
            <Awards awards={book.details.work.awardsWon} />
          </div>
        </div>
        <div className=" basis-1/2 grow-0 shrink">
          <Outlet />
        </div>

        <SimilarBooks id={book_id} />

      </div>
    </>
  )
}



function BookMark({ book_id }: { book_id: string }) {
  const [user, dispatch] = useRouteContext({
    from: "__root__", select(search) {
      return search.userState
    },
  })

  const saveBookMutation = useMutation({
    mutationFn: saveBookFn,
    onSuccess(data, variables) {
      dispatch!(oldData => newUserData(oldData).bookMarks(variables.book_id))
    },
  })
  const removeBookMutation = useMutation({
    mutationFn: removeBookFn,
    onSuccess(data, variables) {
      dispatch!(oldData => newUserData(oldData).bookMarks(variables.book_id))
    },
  })


  if (saveBookMutation.isPending || removeBookMutation.isPending)
    return (
      <LoaderDiv loader={"bars"} accent />
    )

  return (
    <>
      <button onClick={() => {
        if (user.info?.bookMarks?.includes(book_id))
          removeBookMutation.mutate({ book_id, token: user.info?.token });
        else saveBookMutation.mutate({ book_id, token: user.info?.token });

      }}>
        {
          user.info?.bookMarks?.includes(book_id)
            ? <IoBookmark className="fill-teint-light size-5" />
            : <IoBookmark className=" text-accent-light size-5" />
        }
      </button>
      {
        saveBookMutation.error &&
        <ErrorC error={saveBookMutation.error} reset={saveBookMutation.reset} isInDialog />
      }
    </>
  )
}