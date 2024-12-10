import { BiLoader } from "react-icons/bi"

const Pending = ({ page, }: { page?: boolean }) => {
  return (
    <div className={`flex items-center gap-5 justify-center ${page ? 'h-full' : ''}`}>
      <strong>
        loading components
      </strong>
      <BiLoader />
    </div>
  )
}

export default Pending