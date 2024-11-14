import { PostErrorComponent } from '@/ui/Error'
import { GenresOptions } from '@/lib/queriesOptions'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useNavigate, useSearch } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import { TfiAngleDown } from 'react-icons/tfi'
import Checkbox from '@/components/CheckBox'
import { searchObject } from '../../../../utils/types'
import { sorting } from '@/lib/filters'
import { FiFilter, FiSliders } from 'react-icons/fi'
import { Fragment, useState } from 'react'

export const Route = createFileRoute('/books/_Books/_filters')({
  component: Component,
  loader({
    context: {
      queryClient
    },
  }) {
    return queryClient.ensureQueryData(GenresOptions())
  },
  errorComponent: ({ error, reset }) => {
    return <PostErrorComponent error={error} reset={reset} />
  },
  pendingComponent: () => <div>loading components</div>
})

function Component() {
  const navigate = useNavigate()
  const { subGenres, isCopyAvailable, sortBy, inLang, copyCondition, numPages } = useSearch({
    from: '/books/_Books/_filters/filter', select(search) {
      return search
    },
  })
  const [fold, setFold] = useState(false)

  return (
    <>
      <div className="relative border-b border-border w-3/4">
        <button className='flex gap-2 items-center absolute rounded-md -translate-y-1/2 right-1/2 top-1/2 translate-x-1/2 bg-background px-4 py-2'>
          <FiSliders className='opacity-50' />
          <small>sort and Filter</small>
        </button>
      </div>
      <section className='flex flex-col justify-between gap-14 bg-primary'>
        <div className="flex flex-col gap-6 px-2">
          <div className='flex justify-between items-center gap-4'>
            <div className='flex items-center gap-2'>
              <FiFilter />
              <strong>filter :</strong>
            </div>
            <div className="flex items-center gap-6">
              <Link
                className='underline-offset-2 underline'
                to='/books/filter'
              >
                <small>reset filters</small>
              </Link>
              <button
                onClick={() => { setFold(true) }}
                className='underline underline-offset-2'>
                <small>close</small>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 px-4  ">
            {(["inLang", "genres", "copyCondition", "PageNum"]).map((e, i) => (
              <Fragment key={`Filter_names`}>
                <div className="flex gap-1 items-center px-2">
                  <span>{e}</span>
                  <TfiAngleDown className='size-3 opa' />
                </div>
                {
                  i === 0
                    ? <InLangSelecting inLang={inLang} />
                    : i === 1
                      ? < GenresSelecting subGenres={subGenres} />
                      : i === 2
                        ? <CCSelecting copyCondition={copyCondition} />
                        : i === 3
                        && <PageNumSelecting numPages={numPages} />
                }
              </Fragment>
            ))}

          </div>

          <div className=" flex justify-between items-end gap-4 px-4">
            <Checkbox
              active={!!isCopyAvailable}
              onChange={() => {
                navigate({ to: "/books/filter", search: { isCopyAvailable: !isCopyAvailable } })
              }}>
              <span>only available books</span>
            </Checkbox>
            <div className="flex flex-col gap-1 mt-6">
              <small className='px-4'>sort by</small>
              <select
                className="px-3 py-2 text-sm"
                value={sortBy}
                onChange={(e) => {
                  navigate({
                    to: "/books/filter", search: (search) => ({
                      ...search,
                      sortBy: e.target.value as typeof sorting[0]
                    })
                  })

                }}
                defaultValue="default"
              >
                {/* <option value="default" className="cursor-wait invisible hidden">___</option> */}
                {sorting.map((ar) => (
                  <option value={ar} className="text-sm" key={ar}>
                    {ar}
                  </option>
                ))}
              </select>

            </div>
          </div>
        </div>
      </section>

      <Outlet />
    </>
  )
}


function GenresSelecting({ subGenres }: { subGenres: string[] | undefined }) {
  const { data } = useSuspenseQuery(GenresOptions())

  return (
    <div className='flex flex-wrap gap-2 px-4'>
      {
        data.map(g => (
          <Link
            key={`sub_genres_${g}`}
            className={` rounded-lg py-0.5 px-2 ${subGenres?.includes(g) ? 'border-destructive border-b-2' : 'border border-border'}`}
            search={(s) => {
              return {
                ...s,
                subGenres: s?.subGenres
                  ? subGenres?.includes(g) ? s.subGenres.filter(e => g !== e) : [...s.subGenres, g]
                  : [g]
              }

            }}
            to='/books/filter'  >
            <small>{g}</small>
          </Link>
        ))
      }
    </div>
  )
}
function InLangSelecting({ inLang }: { inLang: searchObject["inLang"] | undefined }) {
  const data: searchObject["inLang"] = ["Arabic", "English", "French"] as const

  return (
    <div className='flex flex-wrap gap-2 px-4'>
      {
        data.map(g => (
          <Link
            key={`inLang_${g}`}
            className={` rounded-lg py-0.5 px-2 ${inLang?.includes(g) ? 'border-destructive border-b-2' : 'border border-border'}`}
            search={(s) => {
              return {
                ...s,
                inLang: s?.inLang
                  ? inLang?.includes(g) ? s.inLang.filter(e => g !== e) : [...s.inLang, g]
                  : [g]
              }

            }}
            to='/books/filter'  >
            <small>{g}</small>
          </Link>
        ))
      }
    </div>
  )
}
function CCSelecting({ copyCondition }: { copyCondition: searchObject["copyCondition"] | undefined }) {
  const data: searchObject["copyCondition"] = ["like-new", "new", "ok", "worn"] as const

  return (
    <div className='flex flex-wrap gap-2 px-4'>
      {
        data.map(g => (
          <Link
            key={`CCSelecting_${g}`}
            className={` rounded-lg py-0.5 px-2 ${copyCondition?.includes(g) ? 'border-destructive border-b-2' : 'border border-border'}`}
            search={(s) => {
              return {
                ...s,
                copyCondition: s?.copyCondition
                  ? copyCondition?.includes(g) ? s.copyCondition.filter(e => g !== e) : [...s.copyCondition, g]
                  : [g]
              }

            }}
            to='/books/filter'  >
            <small>{g}</small>
          </Link>
        ))
      }
    </div>
  )
}
function PageNumSelecting({ numPages }: { numPages: searchObject["numPages"] | undefined }) {
  const data = [
    [25, "less than 25 pages"],
    [100, "up to 100p"],
    [500, "between 100 and 500"],
    [1000, "1000 page or more"]
  ] as const

  return (
    <div className='flex flex-wrap gap-2 px-4'>
      {
        data.map(g => (
          <Link
            key={`numPages_${g}`}
            className={` rounded-lg py-0.5 px-2 ${numPages === g[0] ? 'border-destructive border-b-2' : 'border border-border'}`}
            search={(s) => {
              return {
                ...s,
                numPages: numPages !== g[0] ? g[0] : undefined
              }

            }}
            to='/books/filter'  >
            <small>{g[1]}</small>
          </Link>
        ))
      }
    </div>
  )
}