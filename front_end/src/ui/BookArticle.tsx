import { Link } from '@tanstack/react-router';
import { ArticleBooks } from '../../../utils/types'


export function BookArticle({ book }: { book: ArticleBooks, },) {
  // console.log("🚀 ~ BookArticle ~ book:", book)
  return (
    <>
      <article
        className=""
      >
        <Link
          className='flex flex-col items-center gap-2'
          to='/book/$book_id' params={{
            book_id: book._id
          }}
        >
          <div className="relative z-0 aspect-square w-40 py-6 pl-5 pr-4  ">
            <div className="absolute  bottom-0 inset-x-0 top-1/2 rounded-2xl -z-10 bg-accent" />
            <img
              className="rounded-2xl w-full"
              src={book.details.imageUrl}
              alt={book.details.title}
              loading="lazy"
              sizes="(max-width:680px) 90vw, 33vw"
            />
          </div>
          <div className="text-center">
            <h4 className='font-bold'>{book.details.title} </h4>
            <span>{book.details.work.statsRating?.averageRating} </span>
          </div>
        </Link>


      </article>
    </>

  );
}