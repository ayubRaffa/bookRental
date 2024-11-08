import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export function Aside() {
  const [bottom, setBottom] = useState<'0px' | '100%'>('100%')


  const listener = useCallback(() => {
    if (window.matchMedia('(max-width: 767px)').matches) { setBottom('100%') } else { setBottom('0px') }
  }, [])
  useEffect(() => {
    window.addEventListener('resize', listener)
    return () => {
      window.removeEventListener('resize', listener)
    }
  }, [listener])



  return (
    <>
      <button
        type="button"
        onClick={() => {
          setBottom((e) => (e === '100%' ? '0px' : '100%'))
        }}
        className=""
      >
        <FaBars className=" text-3xl fill-black" />
      </button>

      <aside
        style={{ bottom }}
        className="fixed bottom-full  p-0.5 overflow-hidden md:right-auto md:w-aside lg:w-xl-aside top-0 left-0 right-0 z-[1000] md:p-1"
      >

        <div
          className="rounded-lg bg-border  md:px-0 px-8 grow-0 relative z-20 flex flex-col justify-start items-stretch min-h-screen max-h-screen gap-6 overflow-scroll md:overflow-auto"
        >
          {/* //* logo */}
          <button
            type="button"
            onClick={() => {
              setBottom((e) => (e === '100%' ? '0px' : '100%'))
            }}
            className=""
          >
            {bottom === '0px'
              ? <FaTimes className="text-3xl" />
              : <FaBars className=" text-3xl text-black" />}

          </button>
          <div className="md:hidden absolute right-0 m-[.6rem] sm:m-[1.2rem] ">
            <div className="w-16 sm:w-20 md:w-28  aspect-[5/2] opacity-50">
              {/* <img src={"Logo"} alt={`${"APP_INFO.name"} logo`} className="w-full h-full " /> */}
              azer
            </div>
            {/* <Logo width="100%" className=" fill-text text-xl" /> */}
          </div>
          {/* //* pagination */}
          <div className="border  flex flex-col  gap-5
       "
          >

            <Link
              to="/"
              activeProps={{
                className: 'font-bold',
              }}
              activeOptions={{ exact: true }}
              className='border '
            >
              Home
            </Link>{' '}
            <Link
              to="/books/filter"
              activeProps={{
                className: 'font-bold',
              }}
            >
              filter
            </Link>{' '}
            <Link
              to="/books/search"
              activeProps={{
                className: 'font-bold',
              }}
              search={{ string: "سفاح الأزقة", PageNum: 1 }}
            >
              search
            </Link>{' '}
          </div>

        </div>
        {/* // * favorites */}



      </aside>
    </>


  )
}