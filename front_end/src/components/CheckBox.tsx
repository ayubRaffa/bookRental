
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
      className={`${styles} cursor-pointer shrink-0 flex items-baseline ${reverse ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {children}
      <div className="inputContainer inline mx-2 relative input">
        <input
          type="checkbox"
          checked={active}
          onChange={() => {
            onChange()
          }}
          className="w-6 min-w-[1rem] h-4 invisible focus:visible [&~div]:checked:border-none [&~div>div]:checked:block"
        />
        <div className="box min-w-[1rem] h-4 rounded-sm absolute top-0 m-[3px] left-0 right-0 bottom-0 bg-transparent border border-accent-foreground">
          <div className="box min-w-[1.3rem] hidden w-full -rotate-45 border-b-4 border-l-4 h-1/2 border-accent-foreground" />
        </div>
      </div>
    </label>
  )
}

export default Checkbox
