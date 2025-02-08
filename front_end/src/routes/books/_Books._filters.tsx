import { ErrorC } from '@/components/errs/ErrorC'
import { GenresOptions } from '@/lib/Queries/booksQueries'
import { useSuspenseQuery } from '@tanstack/react-query'
import {
  createFileRoute,
  Link,
  useLoaderData,
  useNavigate,
  useRouteContext,
  useRouter,
  useSearch,
} from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import { TfiAngleDown } from 'react-icons/tfi'
import Checkbox from '@/components/CheckBox'
import { FiFilter, FiSliders } from 'react-icons/fi'
import { Fragment, useState } from 'react'
import { FiltersApplied } from '@/ui/FiltersApplied'
import { Section } from '@/components/Section'
import { LuBookCopy, LuBookOpen, LuLanguages } from 'react-icons/lu'
import { TbCategory2 } from 'react-icons/tb'
import { MdOutlineCategory } from 'react-icons/md'
import { FaSortAmountDownAlt } from 'react-icons/fa'
import { newUserData } from '@/lib/user'
import { PARAMS } from '../../../../types'
import { PrimaryGenresData, sorting } from '../../../../utils/constants'
import { BsBookmarkStar } from 'react-icons/bs'

export const Route = createFileRoute('/books/_books/_filters')({
  component: () => (
    <Section noBorder noWrap title={"user bookmarks"}
      icon={
        <BsBookmarkStar />
      }
    >
      <div className=" flex flex-col gap-6">
        <h1 className="self-center">filter & sort</h1>
        <p className="text-center  self-center">
          Welcome to your portal for discovering new worlds!
          <br />
          Use our book-Finder to filter by genre, author, series and more, and let
          us guide you to your next unforgettable read.
          <br />
          Whether you're after a thrilling adventure, heartfelt stories, or
          something entirely new, start your journey ere and find the stores that
          resonate with you
        </p>

        <C />
      </div>
    </Section>
  ),

  loader({ context: { queryClient, userState } }) {
    return queryClient.ensureQueryData(GenresOptions())
  },
})

function C() {
  const navigate = useNavigate()
  const {
    subGenres,
    isCopyAvailable,
    sortBy,
    inLang,
    copyCondition,
    numPages,
  } = useSearch({
    from: '/books/_books/_filters/filter',
    select(search) {
      return search
    },
  })
  // const router = useRouter()
  const [user, dispatch] = useRouteContext({
    from: '/books/_books/_filters',
    select(search) {
      return search.userState!
    },
  })
  // const [fold, setFold] = useState(false)
  // console.log('user?.preferences.primaryGenres', user.preferences?.primaryGenres)

  return (
    <>
      <div className="flex gap-2 items-center self-center">
        <MdOutlineCategory />
        <small>categories.</small>
      </div>
      <section className="mb-3 grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {PrimaryGenresData.map((e) => (
          <button
            className={` flex flex-col ${user?.preferences?.primaryGenres.includes(e.id)
              ? 'activeFilter2 '
              : 'border-border [&>.name]:text-accent'
              }
                      border-b rounded-md  shadow-sm p-3`}
            key={`primaryGenres_${e.id}`}
            onClick={() => {
              if (dispatch)
                dispatch(old => newUserData(old).preference("primaryGenres", e.id))
            }}
          >
            <strong className="name">{e.name}</strong>
            <small className="opacity-25 font-thin whitespace-pre-wrap">
              {e.id}
            </small>
          </button>
        ))}
      </section>
      <Section
        title="sort and Filter"
        wrapped
        icon={<FiSliders className="opacity-50" />}
      >
        <div className="flex flex-col gap-6 px-2">
          <div className="flex justify-between items-start gap-4">
            <div className="flex items-center gap-2">
              <FiFilter />
              <strong>filter :</strong>
            </div>
            <div className="flex items-center gap-6">
              <Link className="underline-offset-2 underline" to="/books/filter">
                <small>reset filters</small>
              </Link>
              {/* <button
                onClick={() => {
                  setFold(true)
                }}
                className="underline underline-offset-2"
              >
                <small>close</small>
              </button> */}
            </div>
          </div>

          <div className="flex flex-col gap-4 px-4  ">
            {[
              [
                'Language',
                <LuLanguages />,
                <InLangSelecting inLang={inLang} />,
              ],
              [
                'Genres',
                <TbCategory2 />,
                <GenresSelecting subGenres={subGenres} />,
              ],
              [
                'Copy Condition',
                <LuBookCopy />,
                <CCSelecting copyCondition={copyCondition} />,
              ],
              [
                'Number of Pages',
                <LuBookOpen />,
                <PageNumSelecting numPages={numPages} />,
              ],
            ].map((e) => (
              <Fragment key={`Filter_names_${e}`}>
                <div className="flex gap-1 items-center px-2">
                  {e[1]}
                  <span>{e[0]}</span>
                  <TfiAngleDown className="size-3 opa" />
                </div>
                {e[2]}
              </Fragment>
            ))}
          </div>
          <div className=" flex justify-between items-end gap-4 px-4">
            <Checkbox
              active={!!isCopyAvailable}
              onChange={() => {
                navigate({
                  to: '/books/filter',
                  search: (s) => ({ ...s, isCopyAvailable: !isCopyAvailable }),
                })
              }}
            >
              <span>only available books</span>
            </Checkbox>
            <div className="flex flex-col gap-1 mt-6">
              <div className={"flex gap-2 items-start"}>
                <FaSortAmountDownAlt />
                <small className="">sort by</small>
              </div>
              <select
                className="px-3 py-2 text-sm bg-accent text-primary rounded-lg"
                value={sortBy}
                onChange={(e) => {
                  navigate({
                    to: '/books/filter',
                    search: (search) => ({
                      ...search,
                      sortBy: e.target.value as (typeof sorting)[0],
                    }),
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
      </Section>
      <FiltersApplied />

      <Outlet />
    </>
  )
}

function GenresSelecting({ subGenres }: { subGenres: string[] | undefined }) {
  const { data } = useSuspenseQuery(GenresOptions())

  return (
    <div className="flex flex-wrap gap-2 px-4">
      {data.map((g) => (
        <Link
          key={`sub_genres_${g}`}
          className={` rounded-lg py-0.5 px-2 `}
          search={(s) => {
            return {
              ...s,
              subGenres: s?.subGenres
                ? subGenres?.includes(g)
                  ? s.subGenres.filter((e) => g !== e)
                  : [...s.subGenres, g]
                : [g],
            }
          }}
          to="/books/filter"
        >
          <small className={subGenres?.includes(g) ? 'activeFilter' : ''}>
            {g}
          </small>
        </Link>
      ))}
    </div>
  )
}
function InLangSelecting({
  inLang,
}: {
  inLang: PARAMS["filtersQuery"]['inLang'] | undefined
}) {
  const data: typeof inLang = [
    'Arabic',
    'English',
    'French',
  ] as const

  return (
    <div className="flex flex-wrap gap-2 px-4">
      {data.map((g) => (
        <Link
          key={`inLang_${g}`}
          className={` rounded-lg py-0.5 px-2 `}
          search={(s) => {
            return {
              ...s,
              inLang: s?.inLang
                ? inLang?.includes(g)
                  ? s.inLang.filter((e) => g !== e)
                  : [...s.inLang, g]
                : [g],
            }
          }}
          to="/books/filter"
        >
          <small className={inLang?.includes(g) ? 'activeFilter' : ''}>
            {g}
          </small>
        </Link>
      ))}
    </div>
  )
}
function CCSelecting({
  copyCondition,
}: {
  copyCondition: PARAMS["filtersQuery"]['copyCondition'] | undefined
}) {
  const data: typeof copyCondition = [
    'like-new',
    'new',
    'ok',
    'worn',
  ] as const

  return (
    <div className="flex flex-wrap gap-2 px-4">
      {data.map((g) => (
        <Link
          key={`CCSelecting_${g}`}
          className={` rounded-lg py-0.5 px-2 `}
          search={(s) => {
            return {
              ...s,
              copyCondition: s?.copyCondition
                ? copyCondition?.includes(g)
                  ? s.copyCondition.filter((e) => g !== e)
                  : [...s.copyCondition, g]
                : [g],
            }
          }}
          to="/books/filter"
        >
          <small className={copyCondition?.includes(g) ? 'activeFilter' : ''}>
            {g}
          </small>
        </Link>
      ))}
    </div>
  )
}
function PageNumSelecting({
  numPages,
}: {
  numPages: PARAMS["filtersQuery"]['numPages'] | undefined
}) {
  const data = [
    [25, 'less than 25 pages'],
    [100, 'up to 100 page'],
    [500, 'between 100 and 500'],
    [1000, '1000 page or more'],
  ] as const

  return (
    <div className="flex flex-wrap gap-2 px-4">
      {data.map((g) => (
        <Link
          key={`numPages_${g}`}
          className={` rounded-lg py-0.5 px-2 `}
          search={(s) => {
            return {
              ...s,
              numPages: numPages !== g[0] ? g[0] : undefined,
            }
          }}
          to="/books/filter"
        >
          <small className={numPages === g[0] ? 'activeFilter' : ''}>
            {g[1]}
          </small>
        </Link>
      ))}
    </div>
  )
}
