import { Section } from '@/components/Section'
import { UpperSection } from '@/components/Upper'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { TbWriting } from 'react-icons/tb'

export const Route = createFileRoute('/Contributor/_contributor')({
  component: () => (
    <UpperSection>
      <Section
        noBorder
        noWrap
        title="contributor"
        icon={<TbWriting className="opacity-50" />}
      >
        <Outlet />
      </Section>
    </UpperSection>
  ),
})
