import { BiLoader } from "react-icons/bi"

function LoaderDiv({ className = '', accent, loader }: { loader: "bars" | "dots", accent?: boolean, className?: string }) {
  return (
    <div className={`${className} loader_${loader}_${accent ? 'accent' : 'primary'} w-8 text-center `}></div>
  )
}

export default LoaderDiv
