import { Link } from '@tanstack/react-router';
import { bookArticle } from '../../../types'
import { FaShareAlt, FaStar } from 'react-icons/fa';
// import { colorFn } from '@/utils/utils';
import { baseUrls } from '@/utils/variables';
import { formatDistance } from 'date-fns';
import { IoBookmark } from 'react-icons/io5';
import { ReadNow } from '@/components/Btn';


export function BookArticle({ book, contributor_id }: { contributor_id?: string, book: bookArticle }) {

  // const bookRead_ids = useRouteContext({
  //   from: "__root__", select(search) {
  //     return search.userState[0]?.bookRead_ids
  //   },
  // })

  return (
    <>
      <article
        className="relative [&_svg]:text-accent-light "
      >
        {book.details?.bookSeries?.position ? (
          <div className=''>
            <small>position: {book.details.bookSeries.position}</small>
          </div>
        ) : <></>}

        <Link
          className='article flex flex-col sm :flex-row bg-primary px-4 py-2 rounded-lg  justify-between gap-2 h-full'
          to='/book/$book_id' params={{
            book_id: book._id
          }}
        >
          {/* <div className="absolute  bottom-0 inset-x-0 top-1/2 rounded-2xl -z-10 bg-accent" /> */}
          <div className='relative flex flex-col self-center'>

            <div className='flex items-center justify-between gap-4'>
              <small className='max-w-24'>{book.details.title}</small>
              <div className='flex gap-2 items-center'>
                <FaStar className='fill-accent' />
                <span>{book.details.work.statsRating?.averageRating}</span>
              </div>
            </div>
            <div className="h-60  w-40 relative">
              <div className="absolute right-full  top-0 p-2 rounded-full">
                {/* //todo share and bookmarks */}
                <div className="h-full flex flex-col gap-3 items-center justify-center">
                  <button>
                    <IoBookmark className='' />
                  </button>
                  <button>
                    <FaShareAlt className='' />
                  </button>

                </div>
              </div>
              <img
                className="rounded-l rounded-r-lg  w-full h-full shadow-lg shadow-accent-light"
                src={`${baseUrls.imageUrl}${book.details.imageUrl}`}
                alt={book.details.title}
                loading="lazy"
                sizes="(max-width:680px) 90vw, 33vw"
              />
              <div className="absolute top-0 left-0.5 bottom-0 right-[97%] bg-white z-10 mix-blend-overlay"></div>
            </div>
          </div>
          <div className=" flex flex-col gap-2 justify-between self-stretch basis-full">
            {/* <div className="flex gap-2 items-center justify-between text-accent">

              <span>{book.details.inLanguage}</span>
            </div> */}
            <div className='p-2 grid grid-cols-2 gap-y-1 gap-x-2 rounded'>
              {book.details.inLanguage ?
                <>
                  <small>language: </small>
                  <span>
                    {book.details.inLanguage}
                  </span>
                </>
                : <></>}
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
              {contributor_id
                ? (
                  <>
                    <small>role: </small>
                    <span>
                      {book.details.contributors.map((e) => {
                        return e._id === contributor_id ? (
                          e.role
                        ) : (<></>)
                      })}
                    </span>
                  </>
                )
                : <></>}
            </div>
            <ReadNow _id={book._id} bookAvailable={book.isCopyAvailable} />
          </div>

        </Link>

      </article >
    </>

  );
}