import { Link } from "@tanstack/react-router";
import { NavBar } from "./Pagination";

export function Aside({ active, setActive, lg }: {
  active?: boolean, setActive?: React.Dispatch<React.SetStateAction<boolean>>, lg?: boolean
}) {


  if (lg) return (
    <aside
      className="bottom-0 ml-6 xl:ml-12 fixed left-0  min-w-32  no-scrollBar  rounded-b-lg overflow-hidden z-[110]"
    >
      <NavBar />
    </aside>
  )

  return (
    <aside
      style={{ bottom: active ? "0%" : "100%" }}
      className="lg:hidden fixed right-0 left-0 top-0 no-scrollBar  rounded-b-lg overflow-hidden z-[110]"
    >
      <NavBar setActive={setActive} />
    </aside>


  )
}

