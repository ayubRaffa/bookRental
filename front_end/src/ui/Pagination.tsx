import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouteContext } from "@tanstack/react-router";
import { BiHome, BiUser } from "react-icons/bi";
import { GiBookshelf } from "react-icons/gi";
import { MdClearAll, MdOutlineDeleteSweep } from "react-icons/md";
import { TfiAngleDoubleUp, TfiClose } from "react-icons/tfi";
import { useState } from "react";
import { baseUrls } from "../../../utils/constants";
import { FiUnlock } from "react-icons/fi";
import { BOOK } from "../../../types";
// import { LuLockKeyholeOpen } from "react-icons/lu";
export function NavBar({ setActive }:
  { setActive?: React.Dispatch<React.SetStateAction<boolean>> }
) {
  const user = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]
    },
  })
  return (
    <div className="relative bor der from-accent bg-background lg:bg-transparent lg:px-0 px-8 pb-14 z-20 flex flex-col gap-2 justify-start items-stretch h-full  max-h-screen ">
      <div className="flex lg:flex-col justify-between py-4 lg:hidden">
        <button
          onClick={() => {
            if (setActive)
              setActive(e => !e)
          }}
          className=" flex gap-3 items-center">
          <TfiClose className="size-6" />
          <span>close</span>
        </button>
        {/* //* logo */}
        <div className="">
          logo
        </div>
      </div>

      <div className="border-b-2 lg:hidden" />

      <nav className="flex flex-col flex-wrap max-h-[30vh]   gap-y-8 gap-x-12 py-4 [&>a]:capitalize "
      >

        <Link
          to="/"
          activeOptions={{ exact: true }}
          inactiveProps={{ className: "opacity-75" }}
          activeProps={{ className: "bg-primary rounded " }}
          className={"flex gap-4 items-center px-1"}
        >
          <BiHome className={"size-5 text-accent"} />
          <strong>
            Home
          </strong>
        </Link>
        <Link
          to="/books/filter"
          inactiveProps={{ className: "opacity-75" }}
          className={"flex gap-4 items-center px-1"}
          activeProps={{ className: "bg-primary rounded " }}

        >
          <GiBookshelf className={"size-5 text-accent"} />
          <strong>
            books
          </strong>
        </Link>
        <Link
          to="/user/account"
          inactiveProps={{ className: "opacity-75" }}
          activeProps={{ className: "bg-primary rounded " }}
          className={"flex gap-4 items-center px-1"}
        >
          <div className={"relative"}>
            <div className={`${user.status === "loggedIn" ? 'bg-green-700' : 'bg-red-700'} absolute right-0 bottom-0 rounded-full size-2  z-10`}></div>
            <BiUser className={"size-5 text-accent"} />
          </div>
          <strong>
            account
          </strong>
        </Link>
        <Link
          to="/user/plans"
          inactiveProps={{ className: "opacity-75" }}
          activeProps={{ className: "bg-primary rounded " }}
          className={"flex gap-4 items-center px-1"}
        >
          <FiUnlock className={"size-5 text-accent stroke"} />
          <strong>
            subscriptions
          </strong>
        </Link>
      </nav>
      <SearchHistory />
      {user.info?.subscription
        ? <></>
        : user.status === "loggedIn"
          ? <Link to={"/user/plans"} className={"py-2 my-4 rounded-lg text-primary text-center bg-accent"}  >
            <strong className={" underline  uppercase"}>
              subscribe
            </strong>
          </Link>
          : (
            <Link to={"/user/account"} className={"py-2 my-4 rounded-lg text-primary text-center bg-accent"}  >
              <strong className={" underline  uppercase"}>
                sign in
              </strong>
            </Link>
          )}
      <button
        type="button"
        onClick={() => {
          if (setActive)
            setActive(e => !e)
        }}
        className="lg:hidden absolute bottom-0 flex justify-center inset-x-0 opacity-50 py-3 bg-accent from-secondary"
      >
        <TfiAngleDoubleUp className="size-7 fill-background" />
      </button>

    </div >
  )
}


function SearchHistory() {
  const queryClient = useQueryClient()
  const history = queryClient.getQueriesData<BOOK["fullDetails"]>({ queryKey: ["book"] })
  const [, setReRender] = useState(false)

  if (!history.length) return <></>

  return (
    <div>
      <div className={"flex gap-2 justify-between"}>
        <small>
          history
        </small>
        <button
          className={'flex items-center gap-2 opacity-50 hover:opacity-100 '}
          onClick={() => {
            queryClient.removeQueries({ queryKey: ['book'], exact: false, type: 'inactive' })
            setReRender((e) => !e)
          }}
        >
          <small>
            clear all
          </small>
          <MdOutlineDeleteSweep className="" />
        </button>
      </div>
      <div className="shadow-sm shadow-slate-500 lg:shadow-none   rounded-xl my-2 max-h-[35vh] no-scrollBar overflow-y-scroll overflow-x-scroll">
        {history.reverse().map((book) => (
          <Link
            key={`history.${book[0][1]}`}
            to={"/book/$book_id"}
            params={{ book_id: book[0][1] as string }}
            className="w-full overflow-hidden [&>div]:hover:opacity-100"
          >
            <div
              style={{ backgroundImage: `url(${baseUrls.imageUrl + book[1]?.book.details.imageUrl})` }}
              className="relative h-20 opacity-60 w-full bg-no-repeat bg-cover bg-origin-border bg-[50%_50%] flex justify-center items-center overflow-hidden
                    [&>.invisible]:hover:visible"
              onMouseEnter={(e) => { e.currentTarget.style.backgroundPositionY = '50%' }}
              onMouseMove={(e) => {
                /* //! */// @ts-expect-error stuff
                const a = parseInt(e.currentTarget?.style?.backgroundPositionY?.match(/\d+/)[0], 10) + e.movementX
                e.currentTarget.style.backgroundPositionY = a > 100 ? '100%' : `${Math.abs(a) || 1}%`
              }}
            >
              <div className="justify-between absolute z-10 inset-y-0 flex right-0 [&>*]:hover:scale-110 mix-blend-difference">
                {/* // * clear */}
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    queryClient.removeQueries({ queryKey: book[0], exact: true, type: 'inactive' })
                    setReRender((r) => !r)
                  }}
                  className={"py-2 px-4 "}
                >
                  <MdOutlineDeleteSweep className="fill-white size-5" />
                </button>
              </div>
              <strong className={`text-white mix-blend-difference`}>{/*    ${id === book[0][1] ? 'visible' : 'invisible'} */}
                {book[1]?.book.details.title}
              </strong>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

