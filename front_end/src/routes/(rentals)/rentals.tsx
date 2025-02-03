import { Section } from "@/components/Section";
import { createFileRoute, Outlet, useLoaderData, useRouteContext } from "@tanstack/react-router";
import { fallback, zodSearchValidator } from "@tanstack/router-zod-adapter";
import { PiHandshake } from "react-icons/pi";
import { z } from "zod";
import { baseUrls } from "../../../../utils/constants";
import { useMemo, useState } from "react";
import { BorrowDialog } from "@/ui/BorrowDialog";
export const Route = createFileRoute('/(rentals)/rentals')({
  component: C,
  validateSearch: zodSearchValidator(z.object({ bookToSwap: z.string().nullable().optional() }).optional()),
  // loader({
  //   context: {
  //     queryClient,
  //     userState,
  //   },
  // }) {
  //   const readingBooks_ids = userState[0].info?.rental_history.filter(e => bookInfo.imageUrlstatus === "reading")?.map(e => e.book_id as string)
  //   return readingBooks_ids?.length && queryClient.ensureQueryData(
  //     ReadingBooksInfoOptions(readingBooks_ids || []),
  //   )
  // },

})


function C() {

  const search = Route.useSearch()
  const user = useRouteContext({ from: "__root__", select: (search) => search.userState[0], })
  console.log('user.info', user.info?.rental_history)
  // const c = useMemo(()=>{
  //   user.info?.rental_history.forEach(e=>{
  //     if(e.status === "reading")
  //   })
  // },[])

  // const { data: readingBooksInfo, isFetching, error, refetch } = useQuery(ReadingBooksInfoOptions(user.info?.rental_history.filter(e => e.status === "reading")?.map(e => e.book_id as string) || []))

  // const data = useMemo(() => {
  //   return readingBooksInfo?.map(e => ({ ...e.details, ...user.info?.rental_history.find((ee) => ee.book_id === e._id) }))
  // }, [readingBooksInfo, user.info?.rental_history])

  const [swapWith_id, setSwapWith_id] = useState("")
  const [, setActive] = useState(true)


  return <Section title={"rentals"} icon={
    <PiHandshake />
  }>

    <>
      {/* {search?.bookToSwap && <span>choose book to swap with</span>} */}
      {user.info?.rental_history?.map((e) => {
        return e.status === "reading"
          ? <div key={`user.info?.rental_history.${e._id}`}>
            <div>
              <img
                className="rounded-l rounded-r-lg  w-full h-full shadow-2xl shadow-accent-light "
                src={`${baseUrls.imageUrl}${e.bookInfo?.imageUrl}`}
                alt={e.bookInfo?.title}
                loading="lazy"
                sizes="(max-width:680px) 90vw, 33vw"
              />
              <span>
                {e.bookInfo?.title}
              </span>
            </div>
            {search?.bookToSwap
              ? <button onClick={() => {
                setSwapWith_id(e.bookInfo?.book_id)
              }}>
                <em>
                  swap with this book
                </em>
              </button>
              : <button>
                <em>
                  {/* //todo */}
                  finished reading ?
                </em>
              </button>}
          </div>
          : e.status === "canceled"
            ? <div className="">

            </div>
            : <div>

            </div>
      })}

      {swapWith_id && <BorrowDialog setActive={setActive} book_id={search!.bookToSwap!} swapWith_id={swapWith_id} />}
    </>


    <Outlet />
  </Section >
}