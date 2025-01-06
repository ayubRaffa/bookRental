import { Link, useSearch } from "@tanstack/react-router"
import { IoCheckmarkDone } from "react-icons/io5"
import { LuBookCopy, LuBookOpen, LuLanguages } from "react-icons/lu"
import { TbCategory2 } from "react-icons/tb"
import { TfiClose } from "react-icons/tfi"

export function FiltersApplied() {
  const search = useSearch({
    from: "/books/_books/_filters/filter",
    select(search) {
      return search
    },
  })
  return search ? (
    <div className="empty:contents opacity- px-4  self-stretch flex items-center gap-x-6 gap-y-1 flex-wrap">
      {search.numPages ? (
        <Link
          search={(s) => ({ ...s, numPages: undefined })}
          replace
          to='/books/filter'
          className='flex gap-x-2 flex-wrap items-center gap-y-1 p-1 my-1'>
          <LuBookOpen />
          <small>{search.numPages}</small>
          <TfiClose className='size-2 fill-accent' />
        </Link>
      ) : ''}
      {search.inLang?.length ? (
        <div className='flex gap-x-2 flex-wrap gap-y-1 my-1'>
          {search.inLang.map(e => (
            <Link
              key={`search.inLang_applied_${e}`}
              to='/books/filter'
              search={(s) => ({ ...s, inLang: s.inLang?.filter(el => el !== e) })}
              replace
              className='flex items-center gap-1 p-1'>
              <LuLanguages />
              <small>
                {e}
              </small>
              <TfiClose className='size-2' />
            </Link>
          ))}
        </div>
      ) : ''}
      {search.copyCondition?.length ? (
        <div className='flex gap-x-2 flex-wrap gap-y-1 my-1'>
          {search.copyCondition.map(e => (
            <Link
              key={`search.copyCondition_applied_${e}`}
              to='/books/filter'
              search={(s) => ({ ...s, copyCondition: s.copyCondition?.filter(el => el !== e) })}
              replace
              className='flex items-center gap-1 p-1'>
              <LuBookCopy />
              <small>
                {e}
              </small>
              <TfiClose className='size-2' />
            </Link>
          ))}
        </div>
      ) : ''}
      {search.subGenres?.length ? (
        <div className='flex gap-x-2 flex-wrap gap-y-1 my-1'>
          {search.subGenres.map(e => (
            <Link
              to='/books/filter'
              key={`search.subGenres_applied_${e}`}
              search={(s) => ({ ...s, subGenres: s.subGenres?.filter(el => el !== e) })}
              replace
              className='flex items-center gap-1 p-1'>
              <TbCategory2 />
              <small>
                {e}
              </small>
              <TfiClose className='size-2' />
            </Link>
          ))}
        </div>
      ) : ''}
      {search.isCopyAvailable ? (
        <Link
          to={"/books/filter"}
          search={(s) => ({ ...s, isCopyAvailable: false })}
          className={"flex gap-x-2 flex-wrap items-center gap-y-1 p-1 my-1"}>
          <IoCheckmarkDone />
          <small>available</small>
          <TfiClose className='size-2' />
        </Link>
      ) : ''}

    </div>
  ) : <></>
}