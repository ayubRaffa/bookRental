import { ErrorC } from '@/components/errs/ErrorC'
import { Section } from '@/components/Section'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { FaArrowLeft, FaBook } from 'react-icons/fa'

export const Route = createFileRoute('/book/_book')({
  component: Component,
  errorComponent: ErrorC,
})


function Component() {
  return (
    <Section
      noBorder
      noWrap
      title="book info"
      icon={<FaBook className="opacity-50" />}
    >
      <Outlet />
    </Section>
  )
}
