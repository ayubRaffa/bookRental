
function LoaderCercle({ r = 65, styles = '' }:{ r?:number, styles?:string }) {
  return (
    <div className={`${styles} bottom-0 right-0 z-[10000]`}>
      <svg
        style={{ width: r, height: r }}
        className=" max-w-[35px] max-h-[35px]  sm:max-w-[45px] sm:max-h-[45px] lg:max-w-[65px] lg:max-h-[65px] relative [animation:rotateCircle_2s_linear_infinite]"
        viewBox="0 0 50 50"
      >
        <circle
          className="fill-none stroke-cyan-50 [stroke-width:4] [stroke-linecap:round] [stroke-dasharray:220]  [animation:animateCercle_3s_linear_.5s_infinite]"
          cx={25}
          cy={25}
          r={15}
        >
        </circle>
        <circle
          className="fill-none stroke-cyan-700 [stroke-width:3] [stroke-linecap:round] [stroke-dasharray:220]  [animation:animateCercle_3s_linear_infinite]"
          cx={25}
          cy={25}
          r={22}
        >
        </circle>
      </svg>
    </div>
  )
}

export default LoaderCercle
