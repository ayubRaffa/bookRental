import { UserBookMarksOptions } from '@/lib/Queries/userQueries'
import { BookArticle } from '@/ui/BookArticle'
import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useRouteContext } from '@tanstack/react-router'
import { Fragment } from 'react'

export const Route = createFileRoute('/user/_bookmarks/bookmarks')({
  component: C,

  loaderDeps({ search }) {
    return { search }
  },
  loader({ context: { queryClient, userState } }) {
    return queryClient.ensureQueryData(UserBookMarksOptions(userState[0].info))
  },
})

function C() {
  const {
    userState: [user],
  } = useRouteContext({ from: '__root__' })
  // console.log("🚀 ~ C ~ user:", user.info?.bookMarks)
  const { data } = useSuspenseQuery(UserBookMarksOptions(user.info))
  // console.log("🚀 ~ C ~ data:", data)

  return (
    <div className={'articlesContainer'}>
      {data.map((article) => (
        <Fragment key={`bookmarks?.article_${article.details.title}`}>
          <BookArticle book={article} />
        </Fragment>
      ))}
    </div>
  )
}
