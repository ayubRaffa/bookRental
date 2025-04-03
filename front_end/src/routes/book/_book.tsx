// import { ErrorC } from '@/components/errs/ErrorC'
import { Section } from '@/components/Section'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { FaBook } from 'react-icons/fa'

export const Route = createFileRoute('/book/_book')({
  component: Component,
})


function Component() {
  const { t } = useTranslation(["bookInfo"])
  return (
    <Section
      noBorder
      noWrap
      title={ t('bookInfo:BookInfo')}
      icon={<FaBook className="opacity-50" />}
    >
      <Outlet />
    </Section>
  )
}
