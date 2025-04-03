import { t } from "i18next"
import LoaderDiv from "./loadersMaterials/LoaderDiv"

const Pending = ({ page, label }: { page?: boolean, label?: string }) => {
  return (
    <div className={`flex items-center gap-5 justify-center ${page ? 'h-full' : ''}`}>
      <strong>
        {label || t('loadingComp')}
      </strong>
      <LoaderDiv loader={"bars"} accent />
    </div>
  )
}

export default Pending