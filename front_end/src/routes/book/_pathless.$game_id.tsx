/* eslint-disable react-hooks/rules-of-hooks */
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { BookDetailsOptions } from '../../queries/options'
import { useSuspenseQuery } from '@tanstack/react-query'

export const Route = createFileRoute('/book/_pathless/$game_id')({
  component: Game,
  loader({ params, context: { queryClient } }) {
    return queryClient.ensureQueryData(BookDetailsOptions(params.game_id))
  },
  onError(err) {
    console.log('🚀 ~ onError ~ err:', err)
  },
  pendingComponent: () => {
    return (
      <div>loading</div>
    )
  },
  pendingMinMs: 500,
  pendingMs: 500,
  errorComponent({ error, reset }) {
    console.log("🚀 ~ errorComponent ~ error:", error)
    const router = useRouter()
    return (
      <div>
        errorComponent({error.message})
        <button
          onClick={() => {
            reset()
            // router.invalidate()
          }}
        >
          reset
        </button>
      </div>
    )
  },
})

function Game() {
  const game_id = Route.useParams().game_id
  const res = useSuspenseQuery(BookDetailsOptions(game_id))
  console.log('🚀 ~ Game ~ data:', res)
  return <h1>{res.data.details.titleComplete}</h1>
}
