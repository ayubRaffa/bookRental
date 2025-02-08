import { Link } from "@tanstack/react-router";
import { plansInfo } from "../../../utils/constants";
import { LeftNavBar } from "./Navbar";
import { GiBookshelf } from "react-icons/gi";
import { BsBookmarks } from "react-icons/bs";
import { GrTransaction } from "react-icons/gr";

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

export function RightAside() {
  return (
    <div className={"hidden mr-6 lg lg:flex flex-col fixed top-32 right-0 min-w-32  no-scrollBar text-end rounded-b-lg overflow-hidden z-[150]"}>
      <h4 className={"lg:max-w-32 lg:text- py-2  capitalize italic text-teint underline underline-offset-8 font-ex trabold"}>
        {plansInfo.slogans[4]}
      </h4>

      <nav className="flex flex-col items-end   gap-8 py-8 [&>a]:capitalize "
      >
        <Link
          to="/rentals"
          search={{ bookToSwap: null }}
          inactiveProps={{ className: "opacity-75" }}
          className={"flex gap-4 items-center px-1"}
          activeProps={{ className: "bg-primary rounded " }}
        >
          <strong>
            rentals
          </strong>
          <GrTransaction className={"size-5 text-accent"} />
        </Link>
        <Link
          to="/user/bookmarks"
          inactiveProps={{ className: "opacity-75" }}
          className={"flex gap-4 items-center px-1"}
          activeProps={{ className: "bg-primary rounded " }}
        >
          <strong>
            bookmarks
          </strong>
          <BsBookmarks className={"size-5 text-accent"} />
        </Link>
      </nav>
    </div>
  )
}

