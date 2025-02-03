import { Section } from "@/components/Section";
import { createFileRoute, Outlet, useLoaderData, useRouteContext } from "@tanstack/react-router";
import { fallback, zodSearchValidator } from "@tanstack/router-zod-adapter";
import { PiHandshake } from "react-icons/pi";
import { z } from "zod";
import { baseUrls } from "../../../../utils/constants";
import { useMemo, useState } from "react";
import { BorrowDialog } from "@/ui/BorrowDialog";
import { USER } from "../../../../types";
import RefreshRentHistory from "@/components/RefreshRentHistory";
import { formatDate, formatDistanceToNow } from "date-fns";
import { GrTransaction } from "react-icons/gr";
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

  const history = useMemo(() => {
    const h: Partial<Record<USER["client"]["rental_history"][number]["status"], USER["client"]["rental_history"]>> = {}
    user.info?.rental_history.forEach((e) => {
      if (h[e.status]) h[e.status]?.unshift(e); else h[e.status] = [e]
    })
    return h
  }, [user.info?.rental_history])
  console.log("🚀 ~ history ~ history:", history)

  const [swapWith_id, setSwapWith_id] = useState("")
  const [, setActive] = useState(true)


  return <Section noWrap title={"rentals"} icon={
    <GrTransaction />
  }>

    <>
      {/* {search?.bookToSwap && <span>choose book to swap with</span>} */}
      <div className={"flex justify-end"}>
        <RefreshRentHistory />
      </div>
      {history.reading?.map(e => (
        <div key={`user.info?.rental_history.${e._id}`}>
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
      ))}


      {history.returned && <span>
        reading history
      </span>}
      {history.returned?.map(e => (
        <div key={`user.info?.rental_history.${e._id}`}>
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
          <div>
            <small>
              borrow in
            </small>
            <small>:</small>
            <span>
              {e.requested_on}
            </span>
          </div>
        </div>
      ))}



      {history.canceled?.map(e => (
        <div key={`user.info?.rental_history.${e._id}`}>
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
          <div>
            <small>
              canceled on
            </small>
            <small>:</small>
            <span>
              {e.canceled_on}
            </span>
          </div>
        </div>
      ))}

      {history.pending?.map(e => (
        <div key={`user.info?.rental_history.${e._id}`} className={"flex gap-3"}>
          <div>
            <img
              className="rounded-l rounded-r-lg w-32  "
              src={`${baseUrls.imageUrl}${e.bookInfo?.imageUrl}`}
              alt={e.bookInfo?.title}
              loading="lazy"
              sizes="(max-width:680px) 40vw, 23vw"
            />
            <span>
              {e.bookInfo?.title}
            </span>
          </div>
          <div className={"flex gap-2 flex-col py-4"}>
            <div className={"flex justify-between gap-2"}>
              <small >
                status :
              </small>
              <em>
                pending ...
              </em>
            </div>
            <div className={"flex gap-2"}>
              <small>
                requested in
              </small>
              <small>:</small>
              <span>
                {formatDistanceToNow(e.requested_on!, { addSuffix: true,/* locale */ })}
              </span>
            </div>
            {/* //todo {e.copy_id} */}
          </div>
        </div>
      ))}

      {swapWith_id && <BorrowDialog setActive={setActive} book_id={search!.bookToSwap!} swapWith_id={swapWith_id} />}
    </>


    <Outlet />
  </Section >
}