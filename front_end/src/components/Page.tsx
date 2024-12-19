import { Link, Navigate, useNavigate } from "@tanstack/react-router";
import { FaArrowLeft } from "react-icons/fa";

export function Page({ children }: { children: JSX.Element }) {
  const nav = useNavigate()
  // console.log('nav', nav({_fromLocation}))
  // console.log('first', Navigate({
  //   state(prev) {
  //     return prev
  //   },
  // }))
  return (
    <div className=" pb-16 max-w-5xl lg:max-w-2xl xl:max-w-4xl 2xl:max-w-5xl w-fit mx-auto md:min-w-[35rem]">
      <div className="flex items-center justify-between mb-10">
        {/*         <button onClick={()=>{

        }} className="px-4 flex gap-2 items-center ">
          <FaArrowLeft />
          <span>back</span>
        </button>
 */}      </div>
      {children}
    </div >
  )
}