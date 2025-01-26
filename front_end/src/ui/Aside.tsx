import { Link } from "@tanstack/react-router";
import { LeftNavBar, RightNavBar } from "./Navbar";
import { useCallback, useEffect } from "react";
import { CiAlignRight } from "react-icons/ci";
import { FaShippingFast } from "react-icons/fa";
import { LuCheckCircle } from "react-icons/lu";

export function LeftAside({ active, setActive, lg }: {
  active?: boolean, setActive?: React.Dispatch<React.SetStateAction<boolean>>, lg?: boolean
}) {


  if (lg) return (
    <aside
      className="bottom-0 ml-6 xl:ml-12 fixed left-0  min-w-32  no-scrollBar  rounded-b-lg overflow-hidden z-[150]"
    >
      <LeftNavBar />
    </aside>
  )

  return (
    <aside
      style={{ bottom: active ? "0%" : "100%" }}
      className="lg:hidden fixed right-0 left-0 top-0 no-scrollBar  rounded-b-lg overflow-hidden z-[150]"
    >
      <LeftNavBar setActive={setActive} />
    </aside>


  )
}
export function RightAside({ active, setActive, book_id }: {
  active?: boolean,
  setActive: React.Dispatch<React.SetStateAction<boolean>>,
  book_id?: string
}) {



  return (
    <div className={"[&>.lg]:hidden lg:[&>.lg]:block [&>.sm]:block lg:[&>.sm]:hidden"}>
      <aside
        // style={{ translate: active ? "0 0" : "100% 0" }}
        className={`${active ? "shadow-right" : "translate-x-full"} lg flex fixed bottom-0  top-0 right-0 min-w-32  no-scrollBar  rounded-b-lg overflow-hidden z-[150] `}
      >
        {/* <div className={"h-full w-full backdrop-blur-sm bg-black bg-opacity-50  grow "} /> */}
        <RightNavBar setActive={setActive} className={"px-2 h-full shadow-top border min-w-72 max-w-md"} book_id={book_id} />
      </aside>
      <aside
        style={{ top: active ? "0%" : "100%" }}
        className="sm lg:hidden fixed right-0 left-0 bottom-0 no-scrollBar  overflow-hidden z-[150]  "
      >
        <div className={"h-[10vh] backdrop-blur-sm "} />
        <RightNavBar className={" rounded-b-lg shadow-top border rounded-3xl"} setActive={setActive} book_id={book_id} />
      </aside>
      <button type={"button"} onClick={() => {
        setActive(true)
      }} className={"flex gap-2 items-center fixed z-[140] bottom-5 right-5 rounded-full bg-primary p-3 border border-white"}>
        <strong className={"text-teint capitalize"}>borrow a copy</strong>
        <FaShippingFast className={"size-8 fill-teint"} />
      </button>
    </div>


  )
}

