import {
  createFileRoute,
  Link,
  Outlet,
  useLoaderData,
  useLocation,
  useRouteContext,
  useRouter,
  useRouterState,
} from '@tanstack/react-router'
import { primaryGenres as G } from '../../../../schema/queries'
import { z } from 'zod'
import { Context } from '../__root'

const primaryGenres: z.infer<typeof G> = [
  "Children's-literatures",
  'Classic',
  'Crime & Mystery',
  'Drama',
  'Fiction',
  'Non-Fiction',
  'Young-adults',
]

export const Route = createFileRoute('/books/_Books')({
  component: () => {
    // const { pathname } = useLocation()
    const router = useRouter()
    const [user, DispatchPreference] = useRouteContext({
      from: '/books/_Books',
      select(search) {
        return search.userState
      },
    })

    return (
      <div className="flex flex-col gap-6 items-center">
        <h1>search & filter</h1>
        <p className="text-center">
          Welcome to your portal for discovering new worlds!
          <br />
          Use our book-Finder to filter by genre, author, series and more, and
          let us guide you to your next unforgettable read.
          <br />
          Whether you're after a thrilling adventure, heartfelt stories, or
          something entirely new, start your journey ere and find the stores
          that resonate with you
        </p>
        <div className="flex gap-3 items-center flex-wrap">
          {primaryGenres.map((e) => (
            <button
              className=""
              key={`primaryGenres_${e}`}
              onClick={() => {
                if (DispatchPreference)
                  DispatchPreference((Old) => {
                    const newUser = Old.updatePreferences('primaryGenres', e)
                    return Object.create(newUser)
                  })
                router.invalidate()
              }}
            >
              <strong
                className={`${user?.preferences.primaryGenres.includes(e) ? 'border-destructive border-b-2' : '  border-border'} text-accent-foreground  border-b rounded-md  shadow-sm p-3`}
              >
                {e}
              </strong>
            </button>
          ))}
        </div>

        <div>
          <Link to="/books/filter" search={{ copyCondition: ['like-new'] }}>
            filter
          </Link>
        </div>

        <Outlet />
      </div>
    )
  },
  loader({ context: { userState } }) {
    return userState
  },
})
