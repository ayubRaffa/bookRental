// import { how_to } from '@/utils/HowTo'
import { createFileRoute } from '@tanstack/react-router'
import { t } from 'i18next'
import { useTranslation } from 'react-i18next'

export const Route = createFileRoute('/how-to/')({
  component: C,
})



function C() {
  useTranslation(["howTo"])
  return (
    <div className="mx-6 lg:mx-32">
      <h2 className={"text-center"}>
        {
          t('howTo:h1')
        }
      </h2>
      <p className={"text-center"}>
        {
          t('howTo:desc')
        }
      </p>
      <div className="py-[10vw] flex flex-col gap-6">
        {t('howTo:steps', { returnObjects: true }).map((e, i) => (
          <div className={" "}>
            <div className={"flex gap-2 items-center"}>
              <span>{i + 1}</span>
              <h4>{e.step}</h4>
            </div>
            <p className={" px-4"}>{e.desc.join(', ')} </p>
          </div>
        ))}
      </div>
    </div>
  )
}