import { BiLoader } from "react-icons/bi"

function LoaderCercle({ styles = '', accent }: { accent?: boolean, styles?: string }) {
  return (
    <div className={`${styles} ${accent ? 'loader2' : 'loader'} w-8`}></div>
  )
}

export default LoaderCercle
