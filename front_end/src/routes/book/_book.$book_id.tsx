/* eslint-disable react-hooks/rules-of-hooks */
import { createFileRoute } from '@tanstack/react-router'
import { BookDetailsOptions } from '../../lib/queriesOptions'
import { useSuspenseQuery } from '@tanstack/react-query'
import { PostErrorComponent } from '@/ui/Error'
import { baseUrls } from '@/utils/variables'

export const Route = createFileRoute('/book/_Book/$book_id')({
  component: Game,
  loader({ params, context: { queryClient } }) {
    return queryClient.ensureQueryData(BookDetailsOptions(params.book_id))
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
    return <PostErrorComponent error={error} reset={reset} />
  },
})

function Game() {
  const book_id = Route.useParams().book_id
  const { data } = useSuspenseQuery(BookDetailsOptions(book_id))
  return (
    <div className="relative flex flex-col items-center gap-3 ">
      <div className="absolute blur-[200px]  -z-10 inset-0  bg-accent rounded-full translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute blur-[100px]  -z-10 inset-0 bg-accent rounded-full -translate-y-1/2 -translate-x-1/2"></div>
      <div className="border-2 border-background rounded-2xl overflow-hidden">
        <img
          src={baseUrls.imageUrl + data.details.imageUrl}
          alt=""
          className="w-full max-h-80"
        />
      </div>
      <div className="flex flex-col gap-2 items-start px-4">
        <h2 className="font-bold text-xl">{data.details.titleComplete}</h2>
        <span>{data.primaryContributor[0].name} </span>
        {/* <div className="flex gap-4 self-stretch justify-evenly">
          <Link className="border-2 rounded-xl bg-accent border-white px-8 py-2">
            read now
          </Link>
          <Link className="border-2 border-white rounded-xl bg-primary-foreground px-8 py-2">
            read nw
          </Link>
        </div> */}
        {/* <div className="">
          <strong>description</strong>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(data.details.description),
            }}
          ></p>
        </div> */}
      </div>
    </div>
  )
}
