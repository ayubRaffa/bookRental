import { baseUrls } from '@/utils/variables';
import { ArticleContributor } from '../../../utils/types'
import { Link } from '@tanstack/react-router';




export function ContributorArticle({ contributor }: { contributor: ArticleContributor, }) {
  return (
    <>
      <article
        className=""
      >
        <Link
          to='/Contributor/$Cont_id'
          params={{ Cont_id: contributor._id.toString() }}>
          <img
            className=""
            src={baseUrls.profileImageUrl + contributor.profileImageUrl}
            alt={contributor.name}
            loading="lazy"
            sizes="(max-width:680px) 90vw, 33vw"
          />
          <span>{contributor.name} </span>
          <span>{contributor.role} </span>

        </Link>

      </article>
    </>

  );
}