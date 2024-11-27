import { FaBars, FaBook, FaSearch, FaTimes } from 'react-icons/fa'
import { LuFileSearch } from 'react-icons/lu'
import { FiAlignRight } from "react-icons/fi";
import { CiSearch, CiUser } from "react-icons/ci";
import { TfiAlignLeft } from 'react-icons/tfi';
import { FieldApiOptions, useForm } from '@tanstack/react-form';
import { Link, useNavigate } from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { z } from 'zod';
import { useQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { FastSearchOptions } from '@/lib/queriesOptions';
import { Fragment, memo, useEffect, useState } from 'react';
import { fastSearchResults } from '../../../types'
import { baseUrls } from '@/utils/variables';
import { formatDistance } from 'date-fns';
import { useRouterState } from '@tanstack/react-router';


const Navbar = ({ active, setActive }: {
  active: boolean, setActive: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  // const [HideResults, setHideResults] = useState(true)
  const queryClient = useQueryClient()
  const { status } = useRouterState()
  const [_, reRender] = useState(false)
  const [String, setString] = useState<string>("")

  // console.log('user', user)

  useEffect(() => {
    // setHideResults(true)
    setString("")
    queryClient.invalidateQueries({ queryKey: ["fast_search"], exact: false })
  }, [queryClient, status])

  const {
    data: Results,
    isFetching,
    isRefetching,
  } = useQuery(FastSearchOptions(String))

  return (
    <nav className=" text-background  sticky top-0 py-3 px-6 z-30 bg-foreground min-h-full">
      <div className='max-w-5xl mx-auto flex flex-col gap-3'>
        <div className='flex justify-between items-center gap-6 px-2'>
          <div className='flex gap-3 items-center'>
            <button
              type="button"
              onClick={() => {
                setActive(e => !e)
              }}
              className=""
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
          <CiUser />
        </div>
        <div className="md:hidden">
          <Searchbox setString={setString} />
        </div>

        <div className="">
          {(isFetching && !isRefetching) && (
            <div className="opacity-50 text-center mx-2  bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-md">
              loading...
            </div>
          )}
          {(Results && String) ?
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
                        alt="" />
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
                        params={{ Cont_id: e._id.toString() }}
                        className="flex items-center gap-3">
                        <img
                          src={baseUrls.profileImageUrl + e.profileImageUrl}
                          alt=""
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

      </div>


    </nav>
  )
}

export default Navbar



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
        <div className=' bg-secondary flex justify-between gap-2 items-center py-1 px-2'>
          <CiSearch className='size-5' />
          <form.Field
            name="string"
            children={(field) => {
              return (
                <label htmlFor="FastSearch" className='flex flex-col gap-1 items-start self-start basis-full px-4' >
                  <input
                    type="text"
                    placeholder='search books, authors and series'
                    id={"FastSearch"}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className='bg-transparent w-full text-start md:min-w-60 lg:min-w-80 '
                  />
                  {field.state.meta.isTouched && field.state.meta.errors.length ? (
                    <em>{field.state.meta.errors.join(',')}</em>
                  ) : null}
                  {field.state.meta.isValidating ? 'Validating...' : null}
                </label>
              )
            }}
          />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <>
                <button type="submit" disabled={!canSubmit}>
                  {isSubmitting ? (
                    <small>...</small>
                  ) : (
                    <small className='rounded p-0.5'>search</small>
                  )}
                </button>
                {/* <button type="reset" onClick={() => form.reset()}>
                Reset
              </button> */}
              </>
            )}
          />
        </div>

      </form>
    </div>
  )
})