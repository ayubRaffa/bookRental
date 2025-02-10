import LoaderDiv from '@/components/loadersMaterials/LoaderDiv'
import { UserBookMarksOptions } from '@/lib/Queries/userQueries'
import { newUserData } from '@/lib/user'
import { removeBookFn } from '@/lib/userQueries/userMutateOptions'
import { BookArticle } from '@/ui/BookArticle'
import { useMutation, useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useRouteContext } from '@tanstack/react-router'
import { Fragment } from 'react'

export const Route = createFileRoute('/user/_bookmarks/bookmarks')({
  component: C,
  loader({ context: { queryClient, userState } }) {
    return queryClient.ensureQueryData(UserBookMarksOptions(userState[0].info))
  },
})

function C() {
  const {
    userState: [user, dispatch],
  } = useRouteContext({ from: '__root__' })
  // console.log("🚀 ~ C ~ user:", user.info?.bookMarks)
  const { data } = useSuspenseQuery(UserBookMarksOptions(user.info))

  const removeBookMutation = useMutation({
    mutationFn: removeBookFn,
    onSuccess(data, variables) {
      dispatch!(oldData => newUserData(oldData).bookMarks(variables.book_id))
    },
  })
  // console.log("🚀 ~ C ~ data:", data)

  return (
    <div className={'articlesContainer'}>
      {data.map((article) => (
        <div key={`bookmarks?.article_${article.details.title}`}>
          <div className={"text-center w-full "}>
            {removeBookMutation.isPending
              ? <LoaderDiv loader={"dots"} accent className={"text-center"} />
              : <button onClick={() => {
                removeBookMutation.mutate({ book_id: article._id, token: user.info!.token })
              }} className={"underline"}>
                <small>remove</small>
              </button>}
          </div>
          <BookArticle book={article} />
        </div>
      ))}
    </div>
  )
}
