import { Link } from "@tanstack/react-router";
import { TfiAngleDoubleUp, TfiClose } from "react-icons/tfi";

export function Pagination({ active, setActive }:
  { active?: boolean, setActive?: React.Dispatch<React.SetStateAction<boolean>> }
) {
  return (
    <div className="relative border from-accent bg-background md:bg-transparent md:px-0 px-8 z-20 flex flex-col md:flex-row gap-2 justify-start items-stretch h-full md:h-fit max-h-screen ">
      <div className="flex md:flex-col justify-between py-4 md:hidden">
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

      <div className="border-b-2 md:hidden" />

      <div className="flex flex-col md:flex-row  gap-y-6 gap-x-12 px-2 [&>a]:capitalize "
      >

        <Link
          to="/"
          // activeProps={{
          //   className: 'font-bold',
          // }}
          activeOptions={{ exact: true }}
          inactiveProps={{ className: "opacity-75" }}
        // activeProps={{ className: `text-red-600` }}

        // className='active:text-red-600'
        >
          <strong>
            Home
          </strong>
        </Link>
        <Link
          to="/books/filter"
          inactiveProps={{ className: "opacity-75" }}
        >
          <strong>
            filter
          </strong>
        </Link>
        <Link
          to="/books/search"
          inactiveProps={{ className: "opacity-75" }}
          search={{ string: "سفاح الأزقة", PageNum: 1 }}
        >
          <strong>
            search
          </strong>
        </Link>
      </div>
      <button
        type="button"
        onClick={() => {
          if (setActive)
            setActive(e => !e)
        }}
        className="md:hidden absolute bottom-0 flex justify-center inset-x-0 opacity-50 py-5 bg-accent from-secondary"
      >
        <TfiAngleDoubleUp className="size-7 fill-background" />
      </button>

    </div>
  )
}