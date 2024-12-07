import Dialog from '@/components/Dialog'
import { faq, highlightFeatures } from '@/utils/FAQ'
import plans, { plansInfo, type plans as P } from '@/utils/plans'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { FaCheck, FaCheckDouble, FaFire } from 'react-icons/fa'
import { IoIosRadioButtonOn, IoIosRadioButtonOff } from 'react-icons/io'
import { TfiAngleRight } from 'react-icons/tfi'

export const Route = createFileRoute('/plans/')({
  component: C,
})

function C() {
  const [YearlyFee, setYearlyFee] = useState(true)
  const [Plan, setPlan] = useState<P>(plans[0])

  return (
    <div className="md:max-w-md md:min-w-[40rem]  mx-auto">
      <h1 className="text-center">{plansInfo.plans.header}</h1>
      <p className="text-center  self-center pb-2">{plansInfo.plans.desc[0]}</p>
      <Features />
      <div className={'flex flex-col gap-8  '}>
        <div className={'mx-6 relative bg-primary'}>
          <div
            className={
              ' rounded-xl z-10 gap-4 flex justify-around items-center relative'
            }
          >
            <button
              className={`px-4 py-2 basis-1/2 shrink-0 grow-0 ${!YearlyFee ? 'text-primary' : ''}`}
              onClick={() => {
                return setYearlyFee(false)
              }}
            >
              <span>pay monthly</span>
            </button>
            <button
              className={`${YearlyFee ? 'text-primary' : ''}  px-4 py-2 basis-1/2 shrink-0 grow-0  flex gap-1 items-center `}
              onClick={() => {
                return setYearlyFee(true)
              }}
            >
              <span>pay yearly</span>
              <span className={'text-xs'}>
                (20% off <FaFire className={'inline fill-red-500'} />)
              </span>
            </button>
          </div>
          <div
            className={`-z-0 pointer-events-none absolute ${!YearlyFee ? 'left-0' : 'left-1/2'} w-1/2 inset-y-0 rounded-xl bg-gradient-to-r from-accent to-secondary`}
          />
        </div>
        <div className="flex flex-col gap-2">
          {plans.map((e) => {
            return (
              <button
                key={`plans.${e.id}`}
                onClick={() => {
                  return setPlan(e)
                }}
                className={`${e.id === Plan?.id ? 'border-2 border-accent' : 'border'}  p-2 flex justify-between items-center rounded-2xl`}
              >
                <div className={'flex gap-2 items-center'}>
                  {e.id === Plan?.id ? (
                    <IoIosRadioButtonOn className={'fill-accent'} />
                  ) : (
                    <IoIosRadioButtonOff />
                  )}
                  <div className={'flex gap-2 items-center'}>
                    <strong
                      className={e.id === Plan?.id ? 'text-accent text-lg' : ''}
                    >
                      {e.label}
                    </strong>
                    <small>({e.id})</small>
                  </div>
                </div>
                <div className="">
                  {YearlyFee ? (
                    <div>
                      <small className={'line-through'}>{e.fee.monthly}</small>{' '}
                      <strong
                        className={`text-xl ${e.id === Plan?.id ? 'text-accent' : ''} inline-flex gap-1`}
                      >
                        {e.fee.yearly}
                        <>.د.م </>
                      </strong>
                      <small>/ month</small>
                    </div>
                  ) : (
                    <div>
                      <strong
                        className={`text-xl ${e.id === Plan?.id ? 'text-accent' : ''} inline-flex gap-1`}
                      >
                        {e.fee.monthly}
                        <>.د.م </>
                      </strong>
                      <small>/ month</small>
                    </div>
                  )}
                </div>
              </button>
            )
          })}
        </div>
        <div className=""></div>
        <div className={'flex flex-col gap-3 px-4 py-4 bg-primary'}>
          <div className={'flex flex-col gap-1'}>
            <span>{Plan?.label} </span>
            <small className={'px-3'}>{Plan?.description}</small>
          </div>
          <small>features:</small>
          {Plan?.features?.map((e) => {
            return (
              <div key={`plan.features.${e}`} className={'flex gap-3 px-3'}>
                <FaCheck className={'fill-accent'} />
                <span
                  dangerouslySetInnerHTML={{
                    __html: e,
                  }}
                ></span>
              </div>
            )
          })}
        </div>
        <button
          className={
            'self-center  px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary'
          }
        >
          <strong className={'uppercase'}>subscribe</strong>
        </button>
      </div>
      {/* <Outlet /> */}
      {/* //! faq */}
      <div className="pt-12 px-6">
        <Faq />
      </div>
    </div>
  )
}

function Faq() {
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

function Features() {
  const [Feature, setFeature] = useState<(typeof highlightFeatures)[0] | null>(
    null,
  )
  const [OpenD, setOpenD] = useState(false)
  useEffect(() => {
    if (Feature) setOpenD((e) => !e)
  }, [Feature])
  return (
    <section className="pb-16 flex justify-center gap-3 mx-auto">
      {highlightFeatures.map((e, i) => (
        <button
          onClick={() => setFeature({ ...e })}
          className={` flex flex-col ${
            i === 9 ? 'activeFilter2 ' : 'border-border [&>.name]:text-accent'
          }
                  border-b rounded-md  shadow-sm p-3`}
          key={`features_${e.feature}`}
        >
          <div className={'flex gap-2 items-center'}>
            <e.Icon className={'fill-accent size-5 shrink-0'} />
            <strong className="name">{e.feature}</strong>
          </div>
          <small className="opacity-75 hidden font-thin whitespace-pre-wrap">
            {e.desc}
          </small>
        </button>
      ))}
      {Feature ? (
        <Dialog show={OpenD} setShow={setOpenD}>
          <div>
            <div className={'flex gap-2 items-center text-accent'}>
              <Feature.Icon className={'inline'} />
              <strong>{Feature.feature}</strong>
            </div>
            <p className={'py-2'}>{Feature?.desc}</p>
          </div>
        </Dialog>
      ) : (
        <></>
      )}
    </section>
  )
}
