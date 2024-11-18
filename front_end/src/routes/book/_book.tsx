import { Section } from '@/ui/Section'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { FaArrowLeft, FaBookReader } from 'react-icons/fa'

export const Route = createFileRoute('/book/_Book')({
  component: () => {
    return (
      <div className="relative from-accent">
        <div className='flex items-center justify-between'>
          <Link className="p-4 flex gap-2 items-center ">
            <FaArrowLeft />
            <span>back</span>
          </Link>
        </div>
        <Section
          title='book'
          sectionStyle='border-t'
          icon={
            <FaBookReader className='opacity-50' />
          }>
          <Outlet />
        </Section>

      </div>
    )
  },
})
