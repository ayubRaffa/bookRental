import { useQuery } from "@tanstack/react-query"
import { useLocation } from "@tanstack/react-router"


//todo
// function SimilarGames({ id, gradient }:{ id:string, gradient?:boolean }) {
//   const { pathname } = useLocation()

//   const {
//     isLoading,
//     isPaused,
//     isError,
//     data,
//   } = useQuery(
//     {
//       queryKey: ['SimilarGames', id, 'slim'],
//       queryFn: similarGamesFn(
//         {
//           gameId: id,
//           slim: '1',
//         },
//       ),
//       enabled: !!id,
//       cacheTime: CACHES.notChanging,
//     },
//   )
//   return (
//     <div className={`${gradient ? 'bg-gradient-to-tr from-[hsl(196,64%,9%)] to-slate-900' : 'bg-customBlue-600'} border-slate-400 relative w-full h-40 px-2 overflow-hidden border-t border-opacity-25`}>
//       {(isError || isPaused) ? (
//         <ErrorLogger flexRow />
//       ) : isLoading ? (
//         <div className=" flex items-center justify-center gap-3">
//           <span className="text-center">
//             <Trans i18nKey="loading">loading</Trans>
//           </span>
//           <LoaderDots />
//         </div>
//       ) : (
//         <>
//           <div className="flex justify-between items-center">
//             <small className="p-2">
//               <Trans ns="gameDetails" i18nKey="youMayLikeAlso">you may like also</Trans>
//             </small>
//             <Link
//               className="strong w-fit hover:scale-105  text-ascent-300 py-2 underline underline-offset-2 text-start"
//               to={`/${PATHS.search.i}/${PATHS.search.similors}/${id}`}
//               state={{ from: pathname }}
//             >
//               <small className="underline-offset-2 underline">
//                 <Trans i18nKey="index.seeAll">see more</Trans>
//               </small>
//             </Link>
//           </div>
//           <div
//             onWheel={(e) => {
//               e.currentTarget.scrollBy({ top: 0, left: e.deltaY, behavior: 'smooth' })
//             }}
//             className="overscroll-none no-scrollBar flex-nowrap absolute flex justify-start w-full h-40 gap-3 overflow-x-scroll overflow-y-hidden"
//           >
//             {data?.similors?.map((e) => (e._id !== id ? (
//               <article key={e._id} className="shrink-0 max-w-[10rem] hover:scale-105 p-1">
//                 <Link to={`/${PATHS.gameDetails}/${e._id}`} state={{ from: pathname }}>
//                   <Img
//                     source={{ rawg: e.rawg?.background_image }}
//                     src={e.rawg?.background_image}
//                     alt={`${e?.rawg.name} artwork`}
//                     className="aspect-video w-full rounded-lg  md:min-w-[10rem] min-w-[7rem]"
//                     loading="lazy"
//                     sizes="12rem"
//                   />
//                   <span className="lowercase">{e?.rawg.name}</span>
//                 </Link>
//               </article>
//             ) : ''
//             ))}
//           </div>
//         </>
//       )}

//     </div>
//   )
// }