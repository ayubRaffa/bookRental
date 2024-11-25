import { PrimaryGenresData } from '@/lib/filters'
import {
  createFileRoute,
  Link,
  Outlet,
  useRouteContext,
  useRouter,
} from '@tanstack/react-router'
import { MdCategory, MdOutlineCategory } from 'react-icons/md'
import { TbCategory, TbCategoryFilled } from 'react-icons/tb'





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
      <div className=" flex flex-col gap-6  items-center">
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
        <div className="flex gap-2 items-center">
          <MdOutlineCategory />
          <small>categories.</small>
        </div>
        <section className="mb-3 grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {PrimaryGenresData.map((e) => (
            <button
              className={` flex flex-col ${user?.preferences.primaryGenres.includes(e.id)
                ? 'activeFilter2 '
                : 'border-border [&>.name]:text-accent'}
                      border-b rounded-md  shadow-sm p-3`}
              key={`primaryGenres_${e.id}`}
              onClick={() => {
                if (DispatchPreference)
                  DispatchPreference((Old) => {
                    return Old.updatePreferences('primaryGenres', e.id)
                  })
                router.invalidate()
              }}
            >

              <strong className='name'>
                {e.name}
              </strong>
              <small className='opacity-25 font-thin whitespace-pre-wrap'>{e.id}</small>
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
