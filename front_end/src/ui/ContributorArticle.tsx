import { baseUrls } from '@/utils/variables';
import { ArticleContributor } from '../../../utils/types'




export function ContributorArticle({ contributor }: { contributor: ArticleContributor, }) {
  return (
    <>
      <article
        className=""
      >
        <img
          className=""
          src={baseUrls.profileImageUrl + contributor.profileImageUrl}
          alt={contributor.name}
          loading="lazy"
          sizes="(max-width:680px) 90vw, 33vw"
        />
        <span>{contributor.name} </span>
        <span>{contributor.role} </span>


      </article>
    </>

  );
}