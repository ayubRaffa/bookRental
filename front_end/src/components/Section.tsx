import { useEffect, useState } from 'react'
import { TfiAngleDown } from 'react-icons/tfi'
import { Link, useParams } from '@tanstack/react-router';
import { BiLink } from 'react-icons/bi';
// import { GenresApplied } from './FiltersApplied';

export function Section({ noBorder, to, back, wrapped = false, noWrap, icon, children, title = "", background }:
  { noBorder?: boolean, back?: { book_id: string }, to?: boolean, wrapped?: boolean, noWrap?: boolean, icon: JSX.Element, background?: boolean, title?: string, children?: JSX.Element | JSX.Element[] }) {
  const [Wrap, setWrap] = useState(!!window.sessionStorage.getItem(title) || wrapped)
  useEffect(() => {
    window.sessionStorage.setItem(title, Wrap ? " " : "")
  }, [Wrap, title])

  return to ? (
    <div className={`${background ? "bg-primary" : " bg-background"} self-stretch rounded-md `}>
      <div className={`${title ? "[&>svg]:size-5" : "[&>svg]:size-10"} underline flex items-center gap-2 px-2  py-6 `}>
        {icon}
        <h5 className='opacity-75 whitespace-pre-wrap capitalize'>{title}</h5>
        <BiLink className={"text-accent-light"} />
      </div>
    </div >

  ) : Wrap ? (
    <div className={`${background ? "bg-primary" : " bg-background"} self-stretch rounded-md `}>
      <button
        onClick={() => {
          setWrap(false)
        }}
        className="[&>svg]:size-5 flex items-center gap-2 px-2  py-6">
        {icon}
        <h5 className='opacity-75 whitespace-pre-wrap capitalize'>{title}</h5>
      </button>
    </div>
  ) : (
    <section className={`${background ? "bg-primary" : " bg-background"}   my-6 relative rounded-xl lg:px-6 px-2 py-6  ${noBorder ? '' : 'border'}`}>
      {!back
        ? <button
          onClick={() => {
            if (!noWrap) setWrap(true)
          }}
          className={` ${noWrap ? '' : 'underline'} titleBtn flex gap-2 items-center absolute rounded-md -translate-y-1/2 right-1/2 top-0 translate-x-1/2 bg-inherit px-4 py-2`}>
          <div className={`${title ? "[&>svg]:size-5" : "[&>svg]:size-14"}`}>{icon}</div>
          <small className='whitespace-pre capitalize'>{title}</small>
          <TfiAngleDown className={`size-3 ${noWrap ? 'hidden' : ''}`} />
        </button>
        : <Link
          className={` ${noWrap ? '' : 'underline'} titleBtn flex gap-2 items-center absolute rounded-md -translate-y-1/2 right-1/2 top-0 translate-x-1/2 bg-inherit px-4 py-2`}
          to={'/book/$book_id'} params={{ book_id: back.book_id }}>
          <div className={`${title ? "[&>svg]:size-5" : "[&>svg]:size-14"}`}>{icon}</div>
          <small className='whitespace-pre capitalize'>{title}</small>
          <TfiAngleDown className={`size-3 ${noWrap ? 'hidden' : ''}`} />
        </Link>
      }
      {children}
    </section >
  )
}


