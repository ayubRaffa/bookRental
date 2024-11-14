import { PrimaryGenresData } from '@/lib/filters'
import {
  createFileRoute,
  Link,
  Outlet,
  useRouteContext,
  useRouter,
} from '@tanstack/react-router'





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
      <div className="flex flex-col [&>section]:py-12 items-center">
        <h1 className=''>search & filter</h1>
        <p className="text-center ">
          Welcome to your portal for discovering new worlds!
          <br />
          Use our book-Finder to filter by genre, author, series and more, and
          let us guide you to your next unforgettable read.
          <br />
          Whether you're after a thrilling adventure, heartfelt stories, or
          something entirely new, start your journey ere and find the stores
          that resonate with you
        </p>
        <section className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {PrimaryGenresData.map((e) => (
            <button
              className=""
              key={`primaryGenres_${e}`}
              onClick={() => {
                if (DispatchPreference)
                  DispatchPreference((Old) => {
                    const newUser = Old.updatePreferences('primaryGenres', e.id)
                    return Object.create(newUser)
                  })
                router.invalidate()
              }}
            >
              <strong
                className={`${user?.preferences.primaryGenres.includes(e.id)
                  ? 'border-destructive border-b-2'
                  : 'border-border'}
                    text-accent-foreground  border-b rounded-md  shadow-sm p-3`}
              >
                {e.name}
              </strong>
            </button>
          ))}
        </section>
        <Outlet />
      </div>
    )
  },
  loader({ context: { userState } }) {
    return userState
  },
})
