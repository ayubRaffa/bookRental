import { Link } from "@tanstack/react-router";
import { FaArrowLeft } from "react-icons/fa";

export function UpperSection({ children }: { children: JSX.Element }) {
  return (
    <div className="from-accent">
      <div className="flex items-center justify-between">
        <Link className="px-4 flex gap-2 items-center ">
          <FaArrowLeft />
          <span>back</span>
        </Link>
      </div>
      {children}
    </div>
  )
}