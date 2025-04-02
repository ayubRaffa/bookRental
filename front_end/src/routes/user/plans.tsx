import { RefreshSubscription } from '@/components/RefreshBtn'
import { Section } from '@/components/Section'
import Plans from '@/ui/Plans'
import { Features } from '@/ui/ServiceFeatures'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { t } from 'i18next'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiUnlock } from 'react-icons/fi'
import { TfiAngleRight } from 'react-icons/tfi'


export const Route = createFileRoute('/user/plans')({
  beforeLoad({ context: { userState } }) {
    if (userState[0].info?.subscription)
      throw redirect({
        to: '/user/revisePlan',
        replace: true,

      })
  },
  component: C,


})

function C() {
  useTranslation(["plans"])

  const [, setReRender] = useState(false)

  return (
    <Section noWrap title={'subscription plan'} noBorder icon={<FiUnlock />}>
      <div className="pt-12 md:max-w-screen-md">
        <h1 className="text-center">
          {
            t("plans:slogans.1")
          }
        </h1>
        <p className="text-center  self-center pb-2">
          {
            t("plans:desc.1")
          }
        </p>
        <Features />
        <RefreshSubscription setReRender={setReRender} />
        <Plans />
        <div className="pt-12 px-6">
          <Faq />
        </div>
      </div>

    </Section>
  )
}

export function Faq() {
  const [Unfold, setUnfold] = useState(-1)
  return (
    <>
      <span>{
        t("plans:FAskedQ")
      }</span>
      {t("plans:faq", { returnObjects: true }).map((e, i) => {
        return (
          <div key={`faq.${e.q}`} className={'my-2 py-4 px-2'}>
            <button
              onClick={() => {
                setUnfold((e) => (i === e ? -1 : i))
              }}
              className="w-full flex items-center gap-4"
            >
              <TfiAngleRight
                className={`size-3 ${Unfold === i ? 'rotate-90' : ''}`}
              />
              <strong className={'text-start'}>{e.q}</strong>
            </button>
            <div className={`${Unfold === i ? 'block' : 'hidden'} px-8 py-2`}>
              <p>{e.a}</p>

            </div>
          </div>
        )
      })}
    </>
  )
}


