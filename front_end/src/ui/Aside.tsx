import { Link } from "@tanstack/react-router";
import { plansInfo } from "../../../utils/constants";
import { LeftNavBar, RightNavBar } from "./Navbar";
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
export function RightAside({ active, setActive, lg }: {
  active?: boolean, setActive?: React.Dispatch<React.SetStateAction<boolean>>, lg?: boolean
}) {


  if (lg) return (
    <aside
      className="bottom-10 ml-6 xl:ml-12 fixed right-0  min-w-32  no-scrollBar  rounded-b-lg overflow-hidden z-[150]"
    >
      <RightNavBar />
    </aside>
  )

  return (
    <aside
      style={{ bottom: active ? "0%" : "100%" }}
      className="lg:hidden fixed right-0 left-0 top-0 no-scrollBar  rounded-b-lg overflow-hidden z-[150]"
    >
      <RightNavBar setActive={setActive} />
    </aside>


  )
}



