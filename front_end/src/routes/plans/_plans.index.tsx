import plans, { type plans as P } from '@/lib/plans'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useState } from 'react'
import { FaCheck, FaCheckDouble, FaFire } from 'react-icons/fa'
import { IoIosRadioButtonOn, IoIosRadioButtonOff } from 'react-icons/io'
export const Route = createFileRoute('/plans/_plans/')({
  component: C,
})

function C() {
  const [YearlyFee, setYearlyFee] = useState(true)
  const [Plan, setPlan] = useState<P | null>(plans[0])

  return (
    <div className=" flex flex-col gap-6 ">
      <h1 className="self-center">search & filter</h1>
      <p className="text-center  self-center">
        Welcome to your portal for discovering new worlds!
        <br />
        Use our book-Finder to filter by genre, author, series and more, and let
        us guide you to your next unforgettable read.
      </p>
      <div className={'flex flex-col gap-8 max-w-d x-auto min-w-max md:max-w-md md:min-w-[40rem] md:mx-auto'}>
        <div className={"mx-6 relative bg-primary"}>
          <div className={' rounded-xl z-10 gap-4 flex justify-around items-center relative'}>
            <button
              className={`px-4 py-2 basis-1/2 shrink-0 grow-0 ${!YearlyFee ? "text-primary" : ""}`}
              onClick={() => {
                return setYearlyFee(false)
              }}
            >
              <span>pay monthly</span>
            </button>
            <button
              className={`${YearlyFee ? "text-primary" : ""}  px-4 py-2 basis-1/2 shrink-0 grow-0  flex gap-1 items-center `}
              onClick={() => {
                return setYearlyFee(true)
              }}
            >
              <span >
                pay yearly
              </span>
              <span className={"text-xs"}>(20% off <FaFire className={"inline fill-red-500"} />)</span>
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
                  <div className={"flex gap-2 items-center"}>
                    <strong>{e.label}</strong>
                    <small>({e.id})</small>
                  </div>
                </div>
                <div className="">
                  {YearlyFee ? (
                    <div>
                      <small className={'line-through'}>{e.fee.monthly}</small>
                      {" "}
                      <strong>
                        {e.fee.yearly}
                      </strong>
                      <small>/ month</small>
                    </div>
                  ) : (
                    <div>
                      <strong>{e.fee.monthly} </strong>
                      <small>/ month</small>
                    </div>

                  )}
                </div>
              </button>
            )
          })}
        </div>
        <div className="">

        </div>
        <div className={"flex flex-col gap-3 px-4 py-4 bg-primary"}>
          <div className={"flex flex-col gap-1"}>
            <span>{Plan?.label} </span>
            <small className={"px-3"}>
              {Plan?.description}
            </small>
          </div>
          <small>features:</small>
          {Plan?.features?.map((e) => {
            return (
              <div className={'flex gap-3 px-3'}>
                <FaCheck className={"fill-accent"} />
                <span dangerouslySetInnerHTML={{
                  __html: e
                }}></span>
              </div>
            )
          })}
        </div>
        <button className={'self-center  px-10 py-2 rounded-2xl bg-teint bg-gradient-to-r from-accent to-secondary text-primary'}>
          <strong className={'uppercase'}>subscribe</strong>
        </button>
      </div>
      <Outlet />
    </div>
  )
}
