import { Link } from '@tanstack/react-router';
import { seriesArticle } from '../../../types'

export function SeriesArticle({ series }: { series: seriesArticle, }) {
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
