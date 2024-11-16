import { Link } from '@tanstack/react-router';
import { ArticleSeries } from '../../../utils/types'

export function SeriesArticle({ series }: { series: ArticleSeries, }) {
  return (
    <>
      <article
        className=""
      >
        <Link to='/series/$series_id' params={{ series_id: series._id.toString() }}>
          <img
            className=""
            src={series.works[0].img}
            loading="lazy"
            sizes="(max-width:680px) 90vw, 33vw"
          />
          <span>{series.title} </span>

        </Link>

      </article>
    </>

  );
}
