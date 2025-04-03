import { ErrorC } from "@/components/errs/ErrorC"
import LoaderDiv from "@/components/loadersMaterials/LoaderDiv"
import { SimilarBookOptions } from "@/lib/Queries/booksQueries"
import { useQuery } from "@tanstack/react-query"
import { Link, useLocation } from "@tanstack/react-router"
import { baseUrls } from "../../../utils/constants"
import { t } from "i18next"


export function SimilarBooks({ id }: { id: string }) {
  const { pathname } = useLocation()

  const { data, fetchStatus, isPaused, error, refetch } = useQuery(SimilarBookOptions(id))

  return (
    <div className="border-slate-400 relative w-full h-64 px-2 overflow-hidden border-t border-opacity-25">
      {(error) ? (
        <ErrorC error={error} reset={refetch} />
      ) : fetchStatus === "fetching" ? (
        <LoaderDiv loader={"bars"} />
      ) : (
        <>
          <div className="flex justify-between items-center">
            <small className="p-2">
              {
              t("bookInfo:youMayLikeAlso")
              }
            </small>
          </div>
          <div
            onWheel={(e) => {
              e.currentTarget.scrollBy({ top: 0, left: e.deltaY, behavior: 'smooth' })
            }}
            className="overscroll-none no-scrollBar flex-nowrap absolute flex justify-start w-full h-64 gap-3 overflow-x-scroll overflow-y-hidden"
          >
            {data?.map((e) => (
              <article key={e._id} className="shrink-0 max-w-[10rem] hover:scale-105 p-1">
                <Link to={`/book/$book_id`} params={{ book_id: e._id }} state={{ __tempKey: pathname }}>
                  <img
                    src={baseUrls.imageUrl + e.details.imageUrl}
                    className="aspect-[9/12] w-full rounded-lg  md:min-w-[10rem] min-w-[7rem]"
                    loading="lazy"
                    sizes="12rem"
                  />
                  {/* <span className="lowercase">{e.details.title}</span> */}
                </Link>
              </article>
            ))}
          </div>
        </>
      )}

    </div>
  )
}