import { Section } from "@/components/Section";
import { createFileRoute, Link, Outlet, useRouteContext } from "@tanstack/react-router";
import { zodSearchValidator } from "@tanstack/router-zod-adapter";
import { z } from "zod";
import { baseUrls } from "../../../../utils/constants";
import { useMemo, useState } from "react";
import { USER } from "../../../../types";
import RefreshRentHistory from "@/components/RefreshRentHistory";
import { formatDistanceToNow } from "date-fns";
import { BorrowDialogContainer } from "@/ui/BorrowDialogContainer";
import { GiSecretBook } from "react-icons/gi";
import { CgArrowsExchangeAlt } from "react-icons/cg";
import { FaUserCheck } from "react-icons/fa";
import { IoIosUnlock } from "react-icons/io";
export const Route = createFileRoute('/(rentals)/rentals')({
  validateSearch: zodSearchValidator(z.object({ bookToSwap: z.string().nullable().optional() }).optional()),
  component: () => {
    const user = useRouteContext({ from: "__root__", select: (search) => search.userState[0], })
    return (
      <Section noWrap noBorder title={"rentals"} icon={
        <CgArrowsExchangeAlt />
      }>
        {user.status !== "loggedIn"
          ? (
            <div className={"flex flex-col gap-4 justify-center items-center mx-auto max-w-sm py-8"}>
              {/* <GiBookStorm className={"size-20 rotate-180 opacity-50"} /> */}
              <GiSecretBook className={"size-20  opacity-50"} />
              {/* <GiBookAura className={"size-20  opacity-50"} />
          <GiBurningBook className={"size-20  opacity-50"} />
          <GiSpellBook className={"size-20  opacity-50"} />
          <GiBookmarklet className={"size-20  opacity-50"} />
          <LuBookKey className={"size-20  opacity-50"} /> */}
              <p className={"text-center"}>
                once you subscribe, all your book rentals will be displayed here!
              </p>
              <Link className={"underline underline-offset-2 flex gap-2 items-center"} to={"/user/account"} state={{ __tempKey: location.pathname }}>
                <FaUserCheck className="text-accent" />
                <em>
                  <span>
                    sign up now
                  </span>
                </em>
              </Link>
            </div>
          )
          : !user.info?.subscription?._id ? (
            <div className={"flex flex-col gap-4 justify-center items-center mx-auto max-w-sm py-8"}>
              <GiSecretBook className={"size-20  opacity-50"} />
              <p className={"text-center"}>
                once you subscribe, all your book rentals will be displayed here!
              </p>
              <Link
                to={"/user/plans"} state={{ __tempKey: location.pathname }}
                className={"underline underline-offset-2 flex gap-2 items-center"}
              >
                <IoIosUnlock className="text-accent" />
                <em>
                  <span>
                    subscribe now
                  </span>
                </em>
              </Link>
            </div>
          )
            : <C />}
      </Section>
    )
  }

})


function C() {

  const search = Route.useSearch()
  const user = useRouteContext({ from: "__root__", select: (search) => search.userState[0], })



  const history = useMemo(() => {
    const h: Partial<Record<USER["client"]["rental_history"][number]["status"], USER["client"]["rental_history"]>> = {}
    user.info?.rental_history.forEach((e) => {
      if (h[e.status]) h[e.status]?.unshift(e); else h[e.status] = [e]
    })
    return h
  }, [user.info?.rental_history])
  console.log("🚀 ~ history ~ history:", history)
  //
  // const [swapWith_id, setSwapWith_id] = useState(false)
  const [swapWithDialog, setSwapWithDialog] = useState(false)
  const [ReturnBookDialog, setReturnBookDialog] = useState(false)


  return <>
    <div className={"flex justify-end"}>
      <RefreshRentHistory />
    </div>

    {history.reading && <>
      <span>
        currently reading
      </span>
      {history.reading?.map(e => (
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
            <div className={"flex  gap-2"}>
              <small >
                status
              </small>
              <small>:</small>
              <em>
                reading ...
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
            <div className={"flex gap-2"}>
              <small>
                delivered in
              </small>
              <small>:</small>
              <span>
                {formatDistanceToNow(e.droppingDate!, { addSuffix: true,/* locale */ })}
              </span>
            </div>
            {/* <b className={"pt-4"}>
                "your book is on its way! Our delivery agency wll contact you soon. Enjoy your read!"
              </b> */}
            {search?.bookToSwap
              ? <>
                <button className={"underline underline-offset-2"} onClick={() => {
                  setSwapWithDialog(true)
                }}>
                  <strong>
                    <em>
                      swap with this book
                    </em>
                  </strong>
                </button>

                <BorrowDialogContainer
                  btn={false}
                  active={swapWithDialog}
                  setActive={setSwapWithDialog}
                  book_id={search!.bookToSwap!}
                  swapWith_id={e.bookInfo?.book_id}
                />
              </>
              : <div className={"py-6"}>
                <small>
                  {/* //todo */}
                  finished reading ?
                </small>
                <ul className={"list-inside list-disc px-4"}>
                  <li>
                    <Link className={"underline underline-offset-2 text-accent"} to="/books/filter" search={{ sortBy: "recently added" }}>
                      <span>
                        exchange for another, explore new books
                      </span>
                    </Link>
                  </li>
                  <li>
                    <button onClick={() => {
                      setReturnBookDialog(true)
                    }} className={"py-2 underline underline-offset-2"}>
                      <small>
                        return book
                      </small>
                    </button>
                  </li>
                </ul>
              </div>
            }
            {/* //todo {e.copy_id} */}
          </div>
          <BorrowDialogContainer
            active={ReturnBookDialog}
            setActive={setReturnBookDialog}
            btn={false}
            book_id={e.bookInfo?.book_id}
            swapWith_id={e.swapWith_id}
          />
        </div>
      ))}

    </>}


    {history.returned && <>
      <span>
        readings history
      </span>
      {history.returned?.map(e => (
        <div key={`user.info?.rental_history.${e._id}`}>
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
            <div className={"flex  gap-2"}>
              <small >
                status
              </small>
              <small>:</small>
              <em>
                returned ...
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
            <div className={"flex gap-2"}>
              <small>
                delivered in
              </small>
              <small>:</small>
              <span>
                {formatDistanceToNow(e.droppingDate!, { addSuffix: true,/* locale */ })}
              </span>
            </div>

            {/* //todo {e.copy_id} */}
          </div>
        </div>
      ))}
    </>
    }

    {history.canceled && <>
      <span>
        canceled borrow requests
      </span>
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
    </>}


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
    {history.delivering?.map(e => (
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
              delivering ...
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
          <b className={"pt-4"}>
            "your book is on its way! Our delivery agency wll contact you soon. Enjoy your read!"
          </b>
          {e.swapWith_id ? (
            <div>
              <em>
                requested to swap with : {user.info?.rental_history.find(p => p._id === e.swapWith_id)?.bookInfo?.title}
              </em>
              <em className={"px-4"}>
                <small>
                  exchange at delivery
                </small>
              </em>
            </div>
          ) : ("")}
          {/* //todo {e.copy_id} */}
        </div>
      </div>
    ))}
    <Outlet />
  </>
}


