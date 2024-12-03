import { Pagination } from "./Pagination";

export function Aside({ active, setActive }: {
  active: boolean, setActive: React.Dispatch<React.SetStateAction<boolean>>
}) {

  return (
    <>
      <aside
        style={{ bottom: active ? "0%" : "100%" }}
        className="md:hidden fixed right-0 left-0 top-0 no-scrollBar  rounded-b-lg overflow-hidden z-[100]"
      >
        <Pagination setActive={setActive} />
      </aside>
    </>


  )
}




