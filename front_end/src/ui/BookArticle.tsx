import { Link } from '@tanstack/react-router';
import { ArticleBooks } from '../../../utils/types'
import { CiStar } from 'react-icons/ci';
import { FaStar } from 'react-icons/fa';
import { colorFn } from '@/utils/utils';
import { baseUrls } from '@/utils/variables';


export function BookArticle({ book }: { book: ArticleBooks, },) {
  // console.log("🚀 ~ BookArticle ~ book:", book)
  return (
    <>
      <article
        className=""
      >
        <Link
          className='flex items-start justify-start gap-2 relative h-full'
          to='/book/$book_id' params={{
            book_id: book._id
          }}
        >
          {/* <div className="absolute  bottom-0 inset-x-0 top-1/2 rounded-2xl -z-10 bg-accent" /> */}
          <div className="h-full  w-40 ">
            <img
              className="rounded-r-xl  w-full h-full"
              src={`${baseUrls.imageUrl}${book.details.imageUrl}`}
              alt={book.details.title}
              loading="lazy"
              sizes="(max-width:680px) 90vw, 33vw"
            />
          </div>
          <div className="flex flex-col gap-3 justify-between self-stretch">
            <div className='flex flex-col gap-3'>
              <div className="flex gap-3 items-center">
                <FaStar className='fill-accent-foreground' />
                <span style={{ color: colorFn(book.details.work.statsRating?.averageRating) }}>
                  {book.details.work.statsRating?.averageRating}
                </span>
              </div>
              <div className="flex flex-col">
                <h5 className='font-bold text-secondary-foreground'>{book.details.title} </h5>
                {book.details.numPages && <small>{book.details.numPages} (pages)</small>}
              </div>

            </div>
            <small className='text-accent-foreground'>
              {!book.isCopyAvailable && "available"}
            </small>
          </div>
        </Link>


      </article>
    </>

  );
}