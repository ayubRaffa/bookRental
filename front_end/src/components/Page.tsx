

export function Page({ children }: { children: JSX.Element }) {

  return (
    <div className=" pb-16 max-w-5xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-4xl w-fit mx-auto md:min-w-[35rem]">
      {children}
    </div >
  )
}