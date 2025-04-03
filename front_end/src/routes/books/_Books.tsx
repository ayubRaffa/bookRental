// import { ErrorC } from '@/components/errs/ErrorC'
import { Section } from '@/components/Section'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Trans, useTranslation } from 'react-i18next';
// import { FiFilter } from 'react-icons/fi'
import { SiMeilisearch } from "react-icons/si";
export const Route = createFileRoute('/books/_books')({
  component: Component,
})

function Component() {
  const { t } = useTranslation(["books"])
  return (
    <Section noBorder noWrap title={t('header.search&filter')}
      icon={<SiMeilisearch />}
    >
      <div className=" flex flex-col gap-6">
        <h1 className="self-center">
          {
            t('header.filter&sort')
          }
        </h1>
        <p className="text-center  self-center">
          <Trans
            i18nKey="books:subHeader.filter&sort"
            components={{ br: <br /> }}
          />
        </p>

        <Outlet />
      </div>
    </Section>
  )
}
