import {
  createFileRoute,
  Outlet,
} from '@tanstack/react-router'

export const Route = createFileRoute('/books/_books')({
  component: Component,
  loader({ context: { userState } }) {
    return userState
  },
})


function Component() {
  return (
    <div className=" flex flex-col gap-6">
      <h1 className="self-center">search & filter</h1>
      <p className="text-center  self-center">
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
}