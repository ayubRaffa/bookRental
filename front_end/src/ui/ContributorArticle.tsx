import { contributorArticle } from '../../../@types/types'
import { Link } from '@tanstack/react-router';
import { baseUrls } from '../../../utils/constants';




export function ContributorArticle({ contributor }: { contributor: contributorArticle, }) {
  return (
    <>
      <article
        className="relative [&_svg]:text-accent-light"
      >
        <Link
          className='flex flex-col bg-gradient-to-t from-background to-primary rounded-lg sm:flex-row justify-start gap-2 relative h-full'
          to='/Contributor/$Cont_id' params={{
            Cont_id: contributor._id
          }}
        >
          <div className='flex flex-col'>
            {/* <div className='flex items-center justify-between'>
              <small>{contributor.role}</small>
            </div> */}
            <div className="h-60  w-40 relative">
              <img
                className="rounded-l rounded-r-lg  w-full h-full shadow-lg shadow-secondary "
                src={`${baseUrls.profileImageUrl}${contributor.profileImageUrl}`}
                alt={contributor.name}
                loading="lazy"
                sizes="(max-width:680px) 90vw, 33vw"
              />
              <div className="absolute top-0 left-0.5 bottom-0 right-[97%] bg-white z-10 mix-blend-overlay"></div>
            </div>
          </div>
          <div className=" flex flex-col gap-4 justify-between self-stretch">
            <div className='flex flex-col gap-3'>
              <span className='uppercase'>{contributor.name} </span>
            </div>

          </div>

        </Link >

      </article >
    </>

  );
}