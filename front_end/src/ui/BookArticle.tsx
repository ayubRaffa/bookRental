import { ArticleBooks } from '../../../utils/types'


export function BookArticle({ book }: { book: ArticleBooks, },) {
  return (
    <>
      <article
        className=""
      >
        <img
          className=""
          src={book.details.imageUrl}
          alt={book.details.title}
          loading="lazy"
          sizes="(max-width:680px) 90vw, 33vw"
        />
        <span>{book.details.title} </span>


      </article>
    </>

  );
}