import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { FaArrowLeft } from 'react-icons/fa'

export const Route = createFileRoute('/book/_book')({
  component: () => {
    return (
      <div className="relative z-10 bg-gradient-to-b to-white from-accent">
        <Link className="p-4 flex gap-2 items-center ">
          <FaArrowLeft />
          <span>back</span>
        </Link>
        <div className="">
          <Outlet />
        </div>
      </div>
    )
  },
})
