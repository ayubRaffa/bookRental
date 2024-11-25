import { Link } from '@tanstack/react-router';
import { bookArticle } from '../../../types'
import { CiBookmark, CiBookmarkCheck, CiBookmarkPlus, CiStar } from 'react-icons/ci';
import { FaBookmark, FaRegBookmark, FaShare, FaShareAlt, FaStar } from 'react-icons/fa';
// import { colorFn } from '@/utils/utils';
import { baseUrls } from '@/utils/variables';
import { formatDistance } from 'date-fns';
import { FiBookmark } from 'react-icons/fi';
import { LuBookmarkPlus } from 'react-icons/lu';
import { IoBookmark } from 'react-icons/io5';


export function BookArticle({ book }: { book: bookArticle, }) {
  console.log("🚀 ~ BookArticle ~ book:", book.details.primaryGenres)
  // console.log("🚀 ~ BookArticle ~ book:", book)
  return (
    <>
      <article
        className="relative [&_svg]:text-accent-light"
      >
        <Link
          className='flex flex-col bg-gradient-to-t from-background to-primary rounded-lg sm:flex-row justify-start gap-2 relative h-full'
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
              <div className="flex gap-2 items-center text-accent">
                <FaStar className='fill-accent' />
                <span
                // style={{ color: colorFn(book.details.work.statsRating?.averageRating) }}
                >
                  {book.details.work.statsRating?.averageRating}
                </span>
                {/* (<small>{book.details.work.statsRating?.ratingsCount}</small>) */}
              </div>
              <div>
                <div className="flex flex-col">
                  {/* <h5 className='font-bold text-secondary-foreground'>{book.details.title} </h5> */}
                  {book.details.numPages && <small>{book.details.numPages} (pages)</small>}
                </div>
                {book.addedDate
                  ? (
                    <div className="">
                      <small>added in :</small>
                      <span>
                        {formatDistance(
                          new Date(book.addedDate),
                          new Date(),
                          // { addSuffix: false, locale: language === 'ar' ? ar : (language === 'fr' ? fr : undefined) },
                        )}
                      </span>
                    </div>
                  )
                  : ''}
              </div>

              {/* <div className="">

              </div> */}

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