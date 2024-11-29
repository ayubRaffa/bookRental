import { useState } from 'react'
import { TfiAngleDown } from 'react-icons/tfi'
import Dialog from '../components/Dialog';
// import { GenresApplied } from './FiltersApplied';

export function Section({ noBorder, dialog, wrapped = false, noWrap, icon, children, title, background }: { noBorder?: boolean, dialog?: boolean, wrapped?: boolean, noWrap?: boolean, icon: JSX.Element, background?: string, title: string, children: JSX.Element | JSX.Element[] }) {
  const [Wrap, setWrap] = useState(wrapped)

  return Wrap ? (
    <div className={`${background ?? " bg-background"} self-stretch rounded-md `}>
      <button
        onClick={() => {
          setWrap(false)
        }}
        className="[&>svg]:size-5 underline flex items-center gap-2 px-2  py-6">
        {icon}
        <h5 className='opacity-75 whitespace-pre-wrap'>{title}</h5>
      </button>
    </div>
  ) : dialog ? (
    <Dialog show={!Wrap} setShow={setWrap}>
      <div className=''>
        {children}
      </div>
    </Dialog>
  ) : (
    <section className={`${background ?? 'bg-background'} min-w-52 my-6 relative rounded-xl p-6 ${noBorder ? '' : 'border'}`}>
      <button
        onClick={() => {
          if (!noWrap) setWrap(true)
        }}
        className={` ${noWrap ? '' : 'underline'} titleBtn flex gap-2 items-center absolute rounded-md -translate-y-1/2 right-1/2 top-0 translate-x-1/2 bg-inherit px-4 py-2`}>
        <div className='size-4'>{icon}</div>
        <small className='whitespace-pre'>{title}</small>
        <TfiAngleDown className={`size-3 ${noWrap ? 'hidden' : ''}`} />
      </button>
      {children}
    </section >
  )
}


