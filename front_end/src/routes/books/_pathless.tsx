import { createFileRoute, Link, Outlet, useLocation } from '@tanstack/react-router'

export const Route = createFileRoute('/books/_pathless')({
  component: () => {
    const { pathname } = useLocation()
    return (
      <div>
        {pathname === "/books/search"
          ? <div>qdsfdsf</div>
          :
          <Link to='/books/filter' search={{ copyCondition: ["like-new"] }} >filter</Link>
        }
        <Outlet />
      </div>
    )

  },
})
