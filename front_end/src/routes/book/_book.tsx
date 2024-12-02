import { Section } from '@/components/Section'
import { UpperSection } from '@/components/Upper'
import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { FaArrowLeft, FaBook } from 'react-icons/fa'

export const Route = createFileRoute('/book/_book')({
  component: Component
})


function Component() {
  return (
    <UpperSection>
      <Section
        noBorder
        noWrap
        title="book info"
        icon={<FaBook className="opacity-50" />}
      >
        <Outlet />
      </Section>
    </UpperSection>
  )
}
