import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { LuArrowUp, LuArrowUpRightSquare, LuArrowUpZA } from "react-icons/lu";
import { TfiAngleDoubleUp } from "react-icons/tfi";
import { TfiClose } from "react-icons/tfi";
export function Aside({ active, setActive }: {
  active: boolean, setActive: React.Dispatch<React.SetStateAction<boolean>>
}) {

  return (
    <>
      <aside
        style={{ bottom: active ? "0%" : "100%" }}
        className=" fixed right-0 left-0 top-0 no-scrollBar  rounded-b-lg overflow-hidden z-[100]"
      >

        <div
          className="relative border border-red-400 from-accent bg-background md:px-0 px-8 z-20 flex flex-col gap-2 justify-start items-stretch h-full max-h-screen "
        >
          <div className="flex justify-between py-4">
            <button
              onClick={() => {
                setActive(e => !e)
              }}
              className="flex gap-3 items-center">
              <TfiClose className="size-6" />
              <span>close</span>
            </button>
            {/* //* logo */}
            <div className="">
              logo
            </div>
          </div>

          <div className="border-b-2" />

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
            className="absolute bottom-0 flex justify-center inset-x-0 opacity-50 py-5 bg-accent from-secondary"
          >
            <TfiAngleDoubleUp className="size-7" />
          </button>

        </div>


      </aside>
    </>


  )
}