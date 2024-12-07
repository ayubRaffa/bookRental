import { how_to } from '@/utils/HowTo'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/how-to/')({
  component: C,
})



function C() {
  return (
    <div className="mx-6 lg:mx-32">
      <h2 className={"text-center"}>{how_to.h1}</h2>
      <p className={"text-center"}>{how_to.desc}</p>
      <div className="py-[10vw] flex flex-col gap-6">
        {how_to.steps.map((e, i) => (
          <div className={" "}>
            <div className={"flex gap-2 items-center"}>
              <span>{i + 1}</span>
              <h4>{e.step}</h4>
            </div>
            <p className={" px-4"}>{e.desc} </p>
          </div>
        ))}
      </div>
    </div>
  )
}