import { ArticleSeries } from '../../../utils/types'

export function SeriesArticle({ series }: { series: ArticleSeries, }) {
  return (
    <>
      <article
        className=""
      >
        <img
          className=""
          src={series.works[0].img}
          loading="lazy"
          sizes="(max-width:680px) 90vw, 33vw"
        />
        <span>{series.title} </span>


      </article>
    </>

  );
}
