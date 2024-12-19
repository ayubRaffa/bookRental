import LoaderCercle from "./loadersMaterials/LoaderCercle"

const Pending = ({ page, }: { page?: boolean }) => {
  return (
    <div className={`flex items-center gap-5 justify-center ${page ? 'h-full' : ''}`}>
      <strong>
        loading components
      </strong>
      <LoaderCercle accent />
    </div>
  )
}

export default Pending