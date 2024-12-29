import { FaTimes } from 'react-icons/fa'
import { CiSearch, CiUser } from "react-icons/ci";
import { TfiAlignLeft } from 'react-icons/tfi';
import { useForm } from '@tanstack/react-form';
import { Link, useNavigate, useRouteContext } from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { z } from 'zod';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { FastSearchOptions } from '@/lib/booksQueries/Options';
import { Fragment, memo, useEffect, useState } from 'react';
import { useRouterState } from '@tanstack/react-router';
import { baseUrls } from '../../../utils/constants';
import LoaderDiv from '@/components/loadersMaterials/LoaderDiv';

const TopBar = ({ active, setActive }: {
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

export default TopBar



const Searchbox = memo(({ setString }: { setString: React.Dispatch<React.SetStateAction<string>> }) => {
  const navigate = useNavigate()
  const form = useForm({
    defaultValues: {
      string: ""
    },
    onSubmit: async ({ value }) => {
      navigate({
        to: "/books/search", search: (s) => {
          return {
            ...s,
            string: value.string
          }
        }
      })
    },

    validators: {
      onChange: z.object({
        string: z.string().min(3).max(50)
      }),
      onChangeAsync: async ({ value }) => {
        setString(value.string)
        return undefined

      },
      onChangeAsyncDebounceMs: 500,
    },
    asyncDebounceMs: 500,
    validatorAdapter: zodValidator()
  })

  return (
    <div className='basis-full'>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
      >
        <div className=' bg-secondary flex justify-between gap-2 items-center py-1 px-2 rounded-lg'>
          <CiSearch className='size-5' />
          <form.Field
            name="string"
            children={(field) => {
              return (
                <label htmlFor="Fast_Search"  >
                  <input
                    type="text"
                    placeholder='search books, authors and series'
                    id={"Fast_Search"}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
                  />
                </label>
              )
            }}
          />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <button type="submit" disabled={!canSubmit}>
                {isSubmitting ? (
                  <LoaderDiv loader={"bars"} className={"w-5 "} accent />
                ) : (
                  <small className='rounded p-0.5'>search</small>
                )}
              </button>
            )}
          />
        </div>

      </form>
    </div>
  )
})