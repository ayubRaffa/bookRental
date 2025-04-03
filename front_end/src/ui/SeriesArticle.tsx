import { Link } from '@tanstack/react-router';
import { SERIES } from '../../../@types/types'
import { useState } from 'react';


export function SeriesArticle({ series }: { series: SERIES["storedData"], }) {
  const [ShowMore, setShowMore] = useState(false)
  return (
    <>
      <article className="relative [&_svg]:text-accent-light">
        <Link
          className='flex flex-col items-start rounded-lg sm:flex-row justify-start gap-2 relative h-full'
          to='/series/$series_id' params={{
            series_id: series._id
          }}
        >
          <h4 className='underline'>{series.title}</h4>
          <ul className='flex flex-col py-2'>
            {series.works.map((e, i) => {
              if (!ShowMore && i > 3) return (<></>); return (
                <li className='list-disc list-inside'>
                  <small>{e.name}</small>
                </li>
              )
            }
            )}
          </ul>
        </Link>
        <button className='underline' onClick={() => {
          setShowMore(e => !e)
        }}>
          <small>
            {!ShowMore ? '... show more' : 'show less...'}
          </small>
        </button>
      </article >
    </>

  );
}
