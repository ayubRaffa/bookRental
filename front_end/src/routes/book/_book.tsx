import { Section } from '@/components/Section'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { FaArrowLeft, FaBook } from 'react-icons/fa'

export const Route = createFileRoute('/book/_book')({
  component: Component
})


function Component() {
  return (
    <div className="from-accent">
      <div className="flex items-center justify-between">
        <Link className="px-4 flex gap-2 items-center ">
          <FaArrowLeft />
          <span>back</span>
        </Link>
      </div>
      <Section
        noBorder
        noWrap
        title="book info"
        icon={<FaBook className="opacity-50" />}
      >
        <Outlet />
      </Section>
    </div>
  )
}