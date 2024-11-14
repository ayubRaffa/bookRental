import { PostErrorComponent } from '@/ui/Error'
import { FilteredBooksOptions, GenresOptions } from '@/lib/queriesOptions'
import { useSuspenseInfiniteQuery, useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useNavigate, useRouteContext, useSearch } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import { zodSearchValidator } from '@tanstack/router-zod-adapter'
import { Fragment } from 'react'
import { searchObjectSchema } from '../../../../schema/queries'
import { BookArticle } from '@/ui/BookArticle'
import { LuFilterX } from 'react-icons/lu'
import { TfiAngleDown } from 'react-icons/tfi'
import Checkbox from '@/components/CheckBox'
import { sorting } from '@/lib/filters'
import { FiFilter, FiSliders } from 'react-icons/fi'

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
  const { data } = useSuspenseQuery(GenresOptions())
  const { subGenres, isCopyAvailable, sortBy } = useSearch({
    from: '/books/_Books/_filters/filter', select(search) {
      return search
    },
  })
  return (
    <div className='py-8 self-stretch'>
      <div className="flex lg:hidden py-8">
        <button className='flex gap-2 items-center'>
          <FiSliders />
          <span>Filter and sort</span>
        </button>
      </div>
      <div className='lg:flex hidden flex-col justify-between gap-14 '>
        <div className="flex flex-col gap-2 ">
          <div className='flex items-center gap-2  '>
            <FiSliders />
            <strong>filter :</strong>
          </div>
          <div className="md:flex gap-6 hidden ">
            {(["inLang", "genres", "copyCondition", "PageNum", "isCopyAvailable"]).map(e => (
              <div className="flex gap-1 items-center">
                <span>{e}</span>
                <TfiAngleDown />
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center gap-4">
          <div className='flex gap-2'>
            <Checkbox
              active={!!isCopyAvailable}
              onChange={() => {
                navigate({ to: "/books/filter", search: { isCopyAvailable: !isCopyAvailable } })
              }}>
              <span>isCopyAvailable</span>
            </Checkbox>
          </div>
          <div className="">
            <div className="flex gap-2 items-center">
              <strong >sort by</strong>
              <select
                className="px-2 text-sm"
                value={sortBy}
                onChange={(e) => {
                  navigate({ to: "/books/filter", search: { sortBy: e.target.value as typeof sorting[0] } })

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
      </div>

      {/* <div className='grid grid-cols-4 gap-2'>
        {data.map(g => (
          <Link
            key={`sub_genres_${g}`}
            className={`border border-border ${subGenres?.includes(g) ? 'border-destructive' : ''}`}
            search={(s) => {
              return {
                ...s,
                subGenres: s?.subGenres
                  ? subGenres?.includes(g) ? s.subGenres.filter(e => g !== e) : [...s.subGenres, g]
                  : [g]
              }

            }}
            to='/books/filter'  >
            <span>{g}</span>
          </Link>
        ))}
      </div> */}


      <Outlet />

    </div>
  )
}
