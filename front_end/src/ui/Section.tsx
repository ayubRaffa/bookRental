import { Children } from "react";
import { FaBookOpen, FaUserCircle } from "react-icons/fa";
import { FiSliders } from "react-icons/fi";
import { LuGroup } from "react-icons/lu";


export function SortAndFilterSection({ children }: { children: JSX.Element }) {
  return (
    <section className=' relative flex flex-col justify-between gap-14 bg-primary mt-3'>
      <button className='flex gap-2 items-center absolute rounded-md -translate-y-1/2 right-1/2 top-0 translate-x-1/2 bg-primary px-4 py-2'>
        <FiSliders className='opacity-50' />
        <small>sort and Filter</small>
      </button>
      {children}
    </section>

  )
}
export function BookSection({ children }: { children: JSX.Element }) {
  return (
    <section className="relative rounded-xl py-6 border">
      <button className='flex gap-2 items-center absolute rounded-md right-1/2 bottom-full translate-y-1/2 translate-x-1/2 bg-background px-4 py-2'>
        <FaBookOpen className='opacity-50' />
        {/* <LuBookOpen className='opacity-50' /> */}
        <small>books</small>
      </button>
      <div className="">
      {children}
      </div>
    </section>

  )
}
export function ContributorSection({ children }: { children: JSX.Element }) {
  return (
    <section className="relative rounded-xl py-6 ">
      <button className='flex gap-2 items-center absolute rounded-md right-1/2 bottom-full translate-y-1/2 translate-x-1/2 bg-background px-4 py-2'>
        <FaUserCircle className='opacity-50' />
        {/* <LuBookOpen className='opacity-50' /> */}
        <small>authors & contributors</small>
      </button>
      {children}
    </section>

  )
}
export function SeriesSection({ children }: { children: JSX.Element }) {
  return (
    <section className="relative rounded-xl py-6 ">
      <button className='flex gap-2 items-center absolute rounded-md right-1/2 bottom-full translate-y-1/2 translate-x-1/2 bg-background px-4 py-2'>
        <LuGroup className='opacity-50' />
        {/* <LuBookOpen className='opacity-50' /> */}
        <small>works & series</small>
      </button>
      {children}
    </section>

  )
}