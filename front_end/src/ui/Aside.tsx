import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { LuArrowUp, LuArrowUpRightSquare, LuArrowUpZA } from "react-icons/lu";

export function Aside({ active, setActive }: {
  active: boolean, setActive: React.Dispatch<React.SetStateAction<boolean>>
}) {




  return (
    <>
      <aside
        style={{ bottom: active ? "10rem" : "100%" }}
        className="absolute right-0 left-0 top-0 no-scrollBar  rounded-b-lg overflow-hidden z-[100]"
      >

        <div
          className="relative border-2 bg-accent bg-gradient-to-b from-secondary  md:px-0 px-8 z-20 flex flex-col justify-start items-stretch h-full max-h-screen "
        >
          <div className="absolute  right-0 m-[.6rem] sm:m-[1.2rem] ">
            <div className="w-16 sm:w-20 md:w-28  aspect-[5/2]">
              {/* <img src={"Logo"} alt={`${"APP_INFO.name"} logo`} className="w-full h-full " /> */}
              azer
            </div>
            {/* <Logo width="100%" className=" fill-text text-xl" /> */}
          </div>
          {/* //* pagination */}
          <div className="flex flex-col  gap-5 "
          >

            <Link
              to="/"
              activeProps={{
                className: 'font-bold',
              }}
              activeOptions={{ exact: true }}
              className=''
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
          <button
            type="button"
            onClick={() => {
              setActive(e => !e)
            }}
            className="absolute bottom-0 flex justify-center inset-x-0"
          >
            <LuArrowUp className="size-6" />

          </button>

        </div>


      </aside>
    </>


  )
}