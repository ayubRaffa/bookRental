import { RefreshSubscription } from '@/components/RefreshBtn'
import { Section } from '@/components/Section'
import Plans from '@/ui/Plans'
import { Features } from '@/ui/ServiceFeatures'
import { faq } from '@/utils/FAQ'
import { createFileRoute, redirect, useRouteContext } from '@tanstack/react-router'
import { useState } from 'react'
import { FiUnlock } from 'react-icons/fi'
import { TfiAngleRight } from 'react-icons/tfi'

const plansInfo = {
  header: "subscription plans",
  slogans: [
    "books delivered, dreams unlocked",
    "discover, read, repeat - join now",
    "more books, less hassle",
    "unlimited stories, one simple subscription"
  ],
  desc: [
    "Discover the joy of reading with flexible plans tailored to your pace. Enjoy a world of stories delivered to your door—subscribe today and start your next adventure!",
    "Discover endless adventures, knowledge, and inspiration with our book rental plans. Choose a subscription that fits your reading habits and enjoy access to a wide selection of books delivered right to your doorstep. From casual readers to avid book lovers, there’s a plan for everyone. Join now and start your journey through the pages of your next favorite story!"
  ],
}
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

  // const [user, dispatch] = useRouteContext({
  //   from: '__root__', select(search) {
  //     return search.userState
  //   },
  // })

  const [, setReRender] = useState(false)
  //
  return (
    <Section noWrap title={'subscription plan'} noBorder icon={<FiUnlock />}>
      <div className="pt-12 md:max-w-screen-md">
        <h1 className="text-center">{plansInfo.slogans[0]}</h1>
        <p className="text-center  self-center pb-2">
          {plansInfo.desc[0]}
        </p>
        <Features />
        <RefreshSubscription setReRender={setReRender}  />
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
      <span>frequently asked questions</span>
      {faq.map((e, i) => {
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


