export function Section({ icon, children, title, sectionStyle = "" }: { icon: JSX.Element, sectionStyle?: string, title: string, children: JSX.Element | JSX.Element[] }) {
  return (
    <section className={`${sectionStyle} relative rounded-xl py-6 border self-stretch`}>
      <button className='titleBtn flex gap-2 items-center absolute rounded-md -translate-y-1/2 right-1/2 top-0 translate-x-1/2 bg-inherit px-4 py-2'>
        {icon}
        <small>{title}</small>
      </button>
      {children}
      {/* <button onClick={() => {

      }} className="absolute z-50 right-2 bottom-0 translate-y-1/2 bg-background rounded-lg py-1 px-4">
        <small>close</small>
      </button> */}
    </section>

  )
}
