import { FaTimes } from 'react-icons/fa'
import { CiUser } from "react-icons/ci";
import { TfiAlignLeft, TfiAngleDoubleDown, TfiAngleDoubleUp, TfiClose } from 'react-icons/tfi';
import { Link, useRouteContext } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { FastSearchOptions } from '@/lib/booksQueries/Options';
import { Fragment, useEffect, useState } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { baseUrls, plans } from '../../../utils/constants';
import Searchbox from './Searchbox';
import { GiBookshelf } from 'react-icons/gi';
import { BiHome, BiUser } from 'react-icons/bi';
import { FiUnlock } from 'react-icons/fi';
import { BOOK } from '../../../types';
import { MdOutlineDeleteSweep } from 'react-icons/md';
import { useMemo } from 'react';

export const TopNavBar = ({ active, setActive }: {
  active: boolean, setActive: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  const queryClient = useQueryClient()
  const { status } = useRouterState()
  const userInfo = useRouteContext({
    from: '__root__', select(search) {
      return search.userState[0]!.info
    },
  })
  const [String, setString] = useState<string>("")


  useEffect(() => {
    setString("")
    queryClient.invalidateQueries({ queryKey: ["fast_search"], exact: false })
  }, [queryClient, status])

  const {
    data: Results,
    isFetching,
    fetchStatus,
    isRefetching,
  } = useQuery(FastSearchOptions(String))

  return (
    <div className=" text-background z-[110] sticky top-0 py-3 px-6  bg-foreground min-h-full">
      <div className='max-w-5xl mx-auto flex flex-col gap-3'>
        <div className='flex justify-between items-center gap-6 px-2'>
          <div className='flex gap-3 items-center'>
            <button
              type="button"
              onClick={() => {
                setActive(e => !e)
              }}
              className="lg:hidden"
            >
              {active
                ? <FaTimes className="text-3xl" />
                : <TfiAlignLeft className=" text-3xl" />}
            </button>
            <Link to='/'>
              Logo
            </Link>
          </div>
          <div className="hidden md:block">
            <Searchbox setString={setString} />
          </div>
          {(
            <Link to={"/user/account"} className={"flex gap-2 items-center"}>
              <em>
                {userInfo?.email.replace(/@.*/, "")}
              </em>
              <CiUser />
            </Link>
          )}
        </div>



        <div className="md:hidden">
          <Searchbox setString={setString} />
        </div>

        <div className="">
          {(fetchStatus === "fetching" && !isRefetching) && (
            <div className="opacity-50 text-center mx-2  bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-md">
              loading...
            </div>
          )}
          {(Results?.length) ?
            <div className="flex flex-col gap-2 even:[&>*]:bg-secondary">
              {Results.map((e) => (
                <Fragment key={`FastSearch_results_${e._id}`}>
                  {e.searchType === "book" ?
                    <Link
                      to='/book/$book_id'
                      params={{ book_id: e._id.toString() }}
                      className="flex items-center gap-3  m-2 h-14">
                      <img
                        className='w-10 aspect-[10/16] rounded'
                        src={baseUrls.imageUrl + e.details.imageUrl}
                        alt={e.details.title}
                      />
                      <span>{e.details.title}</span>
                      {/* {e.details.publicationTime && formatDistance(
                        e.details.publicationTime,
                        new Date(),
                        // { addSuffix: false, locale: language === 'ar' ? ar : (language === 'fr' ? fr : undefined) },
                      )} */}
                    </Link>
                    : e.searchType === "contributors" ?
                      <Link
                        to='/Contributor/$Cont_id'
                        search={{ legacyId: e.legacyId || '' }}
                        params={{ Cont_id: e._id.toString() }}
                        className="flex items-center gap-3">
                        <img
                          src={baseUrls.profileImageUrl + e.profileImageUrl}
                          // alt={e.name}
                          className='w-10 aspect-[10/16]' />
                        <span>{e.name}</span>
                      </Link>
                      : e.searchType === "series" ?
                        <Link
                          to='/series/$series_id'
                          params={{ series_id: e._id.toString() }}
                          className="flex items-center gap-3 m-2 h-14">
                          <div className="w-10">
                            <small>series</small>
                          </div>
                          <span>{e.title}</span>
                        </Link>
                        : <></>}
                </Fragment>
              ))}
            </div>
            :
            ''}
        </div>

        {/* <div className={"hidden md:block"}>
          <Pagination />
        </div> */}
      </div>
    </div>
  )
}

export function RightNavBar({ setActive }:
  { setActive?: React.Dispatch<React.SetStateAction<boolean>> }
) {
  const user = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]
    },
  })

  const userPlan = useMemo(() => {
    if (user.info?.subscription)
      return plans.find((e) => (user.info?.subscription?.payPal_plan_id === e.payPal_plan_id))
  }, [user.info])

  return (
    <div className="relative  bg-background lg:bg-transparent lg:px-0 px-8 pb-14 z-20 flex flex-col gap-2 justify-start items-stretch h-full  max-h-screen ">
      <div className="flex lg:flex-col justify-between py-4 lg:hidden">
        <div className="">
          <small>
            max_concurrent_books
          </small>
          <small>:</small>
          <span>
            {userPlan?.max_concurrent_books}
          </span>
        </div>
        <div className="">
          <small>
            max_books_per_month
          </small>
          <small>:</small>
          <span>
            {userPlan?.max_books_per_month}
          </span>
        </div>
      </div>

      <div className="border-b-2 lg:hidden" />

      <nav className="flex flex-col items-end flex-wrap max-h-[30vh]   gap-y-8 gap-x-12 py-4 [&>a]:capitalize "
      >
        <Link
          to="/rentals"
          inactiveProps={{ className: "opacity-75" }}
          className={"flex gap-4 items-center px-1"}
          activeProps={{ className: "bg-primary rounded " }}

        >
          <strong>
            rentals
          </strong>
          <GiBookshelf className={"size-5 text-accent"} />
        </Link>
        <Link
          to="/user/account"
          inactiveProps={{ className: "opacity-75" }}
          activeProps={{ className: "bg-primary rounded " }}
          className={"flex gap-4 items-center px-1"}
        >
          <strong>
            history
          </strong>
          <div className={"relative"}>
            <div className={`${user.status === "loggedIn" ? 'bg-green-700' : 'bg-red-700'} absolute right-0 bottom-0 rounded-full size-2  z-10`}></div>
            <BiUser className={"size-5 text-accent"} />
          </div>
        </Link>
        <Link
          to="/user/plans"
          inactiveProps={{ className: "opacity-75" }}
          activeProps={{ className: "bg-primary rounded " }}
          className={"flex gap-4 items-center px-1"}
        >
          <strong>
            subscriptions
          </strong>
          <FiUnlock className={"size-5 text-accent stroke"} />
        </Link>
      </nav>
      <SearchHistory />
      <button
        type="button"
        onClick={() => {
          if (setActive)
            setActive(e => !e)
        }}
        className="lg:hidden absolute bottom-0 flex justify-center inset-x-0 opacity-50 py-3 bg-accent from-secondary"
      >
        <TfiAngleDoubleDown className="size-7 fill-background" />
      </button>

    </div >
  )
}
export function LeftNavBar({ setActive }:
  { setActive?: React.Dispatch<React.SetStateAction<boolean>> }
) {
  const user = useRouteContext({
    from: "__root__", select(search) {
      return search.userState[0]
    },
  })
  return (
    <div className="relative bor der from-accent bg-background lg:bg-transparent lg:px-0 px-8 pb-14 z-20 flex flex-col gap-2 justify-start items-stretch h-full  max-h-screen ">
      <div className="flex lg:flex-col justify-between py-4 lg:hidden">
        <button
          onClick={() => {
            if (setActive)
              setActive(e => !e)
          }}
          className=" flex gap-3 items-center">
          <TfiClose className="size-6" />
          <span>close</span>
        </button>
        {/* //* logo */}
        <div className="">
          logo
        </div>
      </div>

      <div className="border-b-2 lg:hidden" />

      <nav className="flex flex-col flex-wrap max-h-[30vh]   gap-y-8 gap-x-12 py-4 [&>a]:capitalize "
      >

        <Link
          to="/"
          activeOptions={{ exact: true }}
          inactiveProps={{ className: "opacity-75" }}
          activeProps={{ className: "bg-primary rounded " }}
          className={"flex gap-4 items-center px-1"}
        >
          <BiHome className={"size-5 text-accent"} />
          <strong>
            Home
          </strong>
        </Link>
        <Link
          to="/books/filter"
          inactiveProps={{ className: "opacity-75" }}
          className={"flex gap-4 items-center px-1"}
          activeProps={{ className: "bg-primary rounded " }}

        >
          <GiBookshelf className={"size-5 text-accent"} />
          <strong>
            books
          </strong>
        </Link>
        <Link
          to="/user/account"
          inactiveProps={{ className: "opacity-75" }}
          activeProps={{ className: "bg-primary rounded " }}
          className={"flex gap-4 items-center px-1"}
        >
          <div className={"relative"}>
            <div className={`${user.status === "loggedIn" ? 'bg-green-700' : 'bg-red-700'} absolute right-0 bottom-0 rounded-full size-2  z-10`}></div>
            <BiUser className={"size-5 text-accent"} />
          </div>
          <strong>
            account
          </strong>
        </Link>
        <Link
          to="/user/plans"
          inactiveProps={{ className: "opacity-75" }}
          activeProps={{ className: "bg-primary rounded " }}
          className={"flex gap-4 items-center px-1"}
        >
          <FiUnlock className={"size-5 text-accent stroke"} />
          <strong>
            subscriptions
          </strong>
        </Link>
      </nav>
      <SearchHistory />
      {user.info?.subscription
        ? <></>
        : user.status === "loggedIn"
          ? <Link to={"/user/plans"} className={"py-2 my-4 rounded-lg text-primary text-center bg-accent"}  >
            <strong className={" underline  uppercase"}>
              subscribe
            </strong>
          </Link>
          : (
            <Link to={"/user/account"} className={"py-2 my-4 rounded-lg text-primary text-center bg-accent"}  >
              <strong className={" underline  uppercase"}>
                sign in
              </strong>
            </Link>
          )}
      <button
        type="button"
        onClick={() => {
          if (setActive)
            setActive(e => !e)
        }}
        className="lg:hidden absolute bottom-0 flex justify-center inset-x-0 opacity-50 py-3 bg-accent from-secondary"
      >
        <TfiAngleDoubleUp className="size-7 fill-background" />
      </button>

    </div >
  )
}


function SearchHistory() {
  const queryClient = useQueryClient()
  const history = queryClient.getQueriesData<BOOK["fullDetails"]>({ queryKey: ["book"] })
  const [, setReRender] = useState(false)

  if (!history.length) return <></>

  return (
    <div>
      <div className={"flex gap-2 justify-between"}>
        <small>
          history
        </small>
        <button
          className={'flex items-center gap-2 opacity-50 hover:opacity-100 '}
          onClick={() => {
            queryClient.removeQueries({ queryKey: ['book'], exact: false, type: 'inactive' })
            setReRender((e) => !e)
          }}
        >
          <small>
            clear all
          </small>
          <MdOutlineDeleteSweep className="" />
        </button>
      </div>
      <div className="shadow-sm shadow-slate-500 lg:shadow-none   rounded-xl my-2 max-h-[35vh] no-scrollBar overflow-y-scroll overflow-x-scroll">
        {history.reverse().map((book) => (
          <Link
            key={`history.${book[0][1]}`}
            to={"/book/$book_id"}
            params={{ book_id: book[0][1] as string }}
            className="w-full overflow-hidden [&>div]:hover:opacity-100"
          >
            <div
              style={{ backgroundImage: `url(${baseUrls.imageUrl + book[1]?.book.details.imageUrl})` }}
              className="relative h-20 opacity-60 w-full bg-no-repeat bg-cover bg-origin-border bg-[50%_50%] flex justify-center items-center overflow-hidden
                    [&>.invisible]:hover:visible"
              onMouseEnter={(e) => { e.currentTarget.style.backgroundPositionY = '50%' }}
              onMouseMove={(e) => {
                /* //! */// @ts-expect-error stuff
                const a = parseInt(e.currentTarget?.style?.backgroundPositionY?.match(/\d+/)[0], 10) + e.movementX
                e.currentTarget.style.backgroundPositionY = a > 100 ? '100%' : `${Math.abs(a) || 1}%`
              }}
            >
              <div className="justify-between absolute z-10 inset-y-0 flex right-0 [&>*]:hover:scale-110 mix-blend-difference">
                {/* // * clear */}
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    queryClient.removeQueries({ queryKey: book[0], exact: true, type: 'inactive' })
                    setReRender((r) => !r)
                  }}
                  className={"py-2 px-4 "}
                >
                  <MdOutlineDeleteSweep className="fill-white size-5" />
                </button>
              </div>
              <strong className={`text-white mix-blend-difference`}>{/*    ${id === book[0][1] ? 'visible' : 'invisible'} */}
                {book[1]?.book.details.title}
              </strong>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}