/* eslint-disable react-hooks/rules-of-hooks */
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { BookDetailsOptions } from '../../queries/options'
import { useSuspenseQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '@/error'

export const Route = createFileRoute('/book/$game_id')({
  component: Game,
  loader({ params, context: { queryClient } }) {
    return queryClient.ensureQueryData(BookDetailsOptions(params.game_id))
  },
  onError(err) {
    console.log('🚀 ~ onError ~ err:', err)
  },
  pendingComponent: () => {
    return <div>loading</div>
  },
  pendingMinMs: 500,
  pendingMs: 500,
  errorComponent({ error, reset }) {
    console.log('🚀 ~ errorComponent ~ error:', error)
    // const router = useRouter()
    return (
      <PostErrorComponent error={error} reset={reset} />
    )
  },
})

function Game() {
  const game_id = Route.useParams().game_id
  const { data } = useSuspenseQuery(BookDetailsOptions(game_id))
  return (
    <div className='flex flex-col items-center py-6 gap-3'>
      <div className="">
        <img src={data.details.imageUrl} alt="" className='w-full rounded-2xl' />
      </div>
      <h2 className='font-bold text-xl' >{data.details.titleComplete}</h2>
      <span>{data.primaryContributor[0].name} </span>
    </div>
  )
}
