import { Section } from '@/components/Section'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { FaArrowLeft } from 'react-icons/fa'
import { GiBookshelf } from 'react-icons/gi'

export const Route = createFileRoute('/series/_series')({
  component: Component
})


function Component() {
  return (
    <div className="">
      <div className="flex items-center justify-between mb-8">
        <Link className="px-4 flex gap-2 items-center ">
          <FaArrowLeft />
          <span>back</span>
        </Link>
      </div>
      {/* <Section
        noBorder
        noWrap
        title="series info"
        icon={<GiBookshelf className="opacity-50" />}
      > */}
      <Outlet />
      {/* </Section> */}
    </div>
  )
}