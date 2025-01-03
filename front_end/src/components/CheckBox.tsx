import { MdOutlineCheckBoxOutlineBlank } from "react-icons/md"
import { TbCheckbox } from "react-icons/tb"

function Checkbox({ children, active, styles = '', onChange, reverse = false }: {
  children: JSX.Element | string
  styles?: string,
  reverse?: boolean
  active: boolean
  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  onChange: Function
}) {
  return (
    <label
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          onChange()
        }
      }}
      className={`${styles} cursor-pointer shrink-0 flex items-center ${reverse ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {children}
      <button type={"button"} onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onChange()
      }}>
        {active
          ? <TbCheckbox className={"stroke-accent size-6"} />
          : <MdOutlineCheckBoxOutlineBlank className={"stroke-accent size-6"} />}
      </button>
    </label>
  )
}

export default Checkbox
