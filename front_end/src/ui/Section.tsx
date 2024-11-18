export function Section({ icon, children, title, sectionStyle = "" }: { icon: JSX.Element, sectionStyle?: string, title: string, children: JSX.Element }) {
  return (
    <section className={`${sectionStyle} relative rounded-xl py-6 border`}>
      <button className='flex gap-2 items-center absolute rounded-md -translate-y-1/2 right-1/2 top-0 translate-x-1/2 bg-background px-4 py-2'>
        {icon}
        <small>{title}</small>
      </button>
      {children}
    </section>

  )
}
