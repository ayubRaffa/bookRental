import { Link } from '@tanstack/react-router';
import { bookArticle } from '../../../types'
import { FaCheckDouble, FaShareAlt, FaStar } from 'react-icons/fa';
// import { colorFn } from '@/utils/utils';
import { baseUrls } from '@/utils/variables';
import { formatDistance } from 'date-fns';
import { IoBookmark } from 'react-icons/io5';
import { useRouteContext } from '@tanstack/react-router';
import { MdMarkAsUnread } from 'react-icons/md';


export function BookArticle({ book }: { book: bookArticle }) {
  console.log("🚀 ~ BookArticle ~ book:", book.details.primaryGenres)
  const bookRead_ids = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]?.bookRead_ids
    },
  })
  // console.log("🚀 ~ BookArticle ~ book:", book)
  return (
    <>
      <article
        className="relative [&_svg]:text-accent-light"
      >
        {book.details?.bookSeries?.position ? (
          <div className='py-'>
            <small>position: {book.details.bookSeries.position}</small>
          </div>
        ) : <></>}

        <Link
          className='flex flex-col bg-gradient-to-t from-background to-primary rounded-lg sm:flex-row justify-start gap-2 relative h-full p-1'
          to='/book/$book_id' params={{
            book_id: book._id
          }}
        >
          {/* <div className="absolute  bottom-0 inset-x-0 top-1/2 rounded-2xl -z-10 bg-accent" /> */}
          <div className='flex flex-col'>
            <div className='flex items-center justify-between'>
              <small>{book.details.title}</small>
              <small className='text-accent'>
                {!book.isCopyAvailable && "available"}
              </small>
            </div>
            <div className="h-60  w-40 relative">
              <img
                className="rounded-l rounded-r-lg  w-full h-full shadow-lg shadow-secondary "
                src={`${baseUrls.imageUrl}${book.details.imageUrl}`}
                alt={book.details.title}
                loading="lazy"
                sizes="(max-width:680px) 90vw, 33vw"
              />
              <div className="absolute top-0 left-0.5 bottom-0 right-[97%] bg-white z-10 mix-blend-overlay"></div>
            </div>
          </div>
          <div className=" flex flex-col gap-4 justify-between self-stretch">
            <div className='flex flex-col gap-3'>
              <div className="flex gap-2 items-center justify-between text-accent">
                <div className='flex gap-2 items-center'>
                  <FaStar className='fill-accent' />
                  <span>{book.details.work.statsRating?.averageRating}</span>
                </div>
                <span>{book.details.inLanguage}</span>
              </div>
              <div className='px-2 grid grid-cols-2 gap-y-1 gap-x-2 '>
                {book.details.numPages ?
                  <>
                    <small>pages: </small>
                    <span>
                      {book.details.numPages}
                    </span>
                  </>
                  : <></>}
                {book.addedDate
                  ? (
                    <>
                      <small>added in :</small>
                      <span>
                        {formatDistance(
                          new Date(book.addedDate),
                          new Date(),
                          // { addSuffix: false, locale: language === 'ar' ? ar : (language === 'fr' ? fr : undefined) },
                        )}
                      </span>
                    </>
                  )
                  : <></>}
              </div>

              <div className=" self-stretch">
                {bookRead_ids?.includes(book._id) ? (
                  <div className='flex gap-2 items-center px-3 py-0.5 rounded-md bg-teint-light text-primary-foreground fill-teint'>
                    <FaCheckDouble className='fill-teint' />
                    <small>finished</small>
                    <small className='text-xs underline underline-offset-2'>read again</small>
                  </div>
                ) : (
                  <div className='flex gap-2 items-center px-3 py-0.5 rounded-md bg-secondary text-primary'>
                    <MdMarkAsUnread className='fill-' />
                    <small>unread yet</small>
                    <small className='text-xs underline underline-offset-2'>read now</small>
                  </div>
                )}
              </div>

            </div>

          </div>
        </Link>
        <div className="absolute right-full  top-6 px-1 rounded-full">
          {/* //todo share and bookmarks */}
          <div className="h-full flex flex-col gap-2 items-center justify-center">
            <button>
              <IoBookmark className='' />
            </button>
            <button>
              <FaShareAlt className='' />
            </button>

          </div>
        </div>

      </article >
    </>

  );
}