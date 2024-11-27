import {
  createFileRoute,
  Outlet,
} from '@tanstack/react-router'

export const Route = createFileRoute('/books/_books')({
  component: () => {
    // const { pathname } = useLocation()

    return (
      <div className=" flex flex-col gap-6  items-center">
        <h1 className="">search & filter</h1>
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

        <Outlet />
      </div>
    )
  },
  loader({ context: { userState } }) {
    return userState
  },
})
