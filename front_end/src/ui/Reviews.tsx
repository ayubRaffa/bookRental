import { useState } from 'react'
import { FaStar } from 'react-icons/fa'
/* //! */// @ts-expect-error require
import DOMPurify from 'dompurify';
import { useQuery } from '@tanstack/react-query';
import { bookReviewsOptions } from '@/lib/queriesOptions';
import Dialog from '@/components/Dialog';


function Reviews({ id }: { id: string }) {
  const { data, isFetching, error, isError } = useQuery(bookReviewsOptions(id))


  const [UnFold, setUnFold] = useState<number>(0)

  if (isError || isFetching) return (
    <div>
      {isError ? (
        <p>n reviews were fund</p>
      ) : (
        <p>loading</p>
      )}
    </div>
  )

  return (
    <>
      {data!.map((e, i) => (
        <div className='rounded-md py-1 px-2 mx-2 my-6 bg- primary flex flex-col gap-2 border-b'>
          <small>review {i + 1}</small>
          <div className={`max-h-40 overflow-hidden `} dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(e.text)
          }}></div>
          {e.text.length > 250 ? (

            <button className='self-end' onClick={() => {
              setUnFold(i + 1)
            }}>
              <small className='underline'>... read more</small>
            </button>
          ) : ''}
          <div className="flex gap-2 items-center py-1">
            <FaStar className='fill-accent' />
            <span className='text-accent'>
              {e.rating.toString()}
            </span>
            <small>
              ({e.likeCount})
            </small>
          </div>
        </div>

      ))}
      {UnFold ? (
        <Dialog show={!!UnFold} setShowIndex={setUnFold} >
          <div dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(data![UnFold - 1].text)
          }}></div>
        </Dialog>
      ) : ""}
    </>
  )
}

export default Reviews