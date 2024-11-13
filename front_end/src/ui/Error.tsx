import * as React from 'react'

import { useQueryErrorResetBoundary } from '@tanstack/react-query'
import { ErrorComponent, ErrorComponentProps, useRouter } from '@tanstack/react-router'

export function PostErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter()
  if (error instanceof PostNotFoundError) {
    return <div>{error.message}</div>
  }
  const queryErrorResetBoundary = useQueryErrorResetBoundary()

  React.useEffect(() => {
    queryErrorResetBoundary.reset()
  }, [queryErrorResetBoundary])

  return (
    <div>
      <button
        className='slkqdfjdslkfj'
        onClick={() => {
          router.invalidate()
        }}
      >
        retry
      </button>
      <ErrorComponent error={error} />
    </div>
  )
}


class PostNotFoundError extends Error { }