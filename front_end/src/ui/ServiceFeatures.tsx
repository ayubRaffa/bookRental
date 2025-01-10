import Dialog from "@/components/dialogs/Dialog"
import { highlightFeatures } from "@/utils/FAQ"
import { useEffect, useState } from "react"

export function Features({ opacity = '100%' }: { opacity?: string }) {
  const [Feature, setFeature] = useState<(typeof highlightFeatures)[0] | null>(
    null,
  )
  const [OpenD, setOpenD] = useState(false)
  useEffect(() => {
    if (Feature) setOpenD((e) => !e)
  }, [Feature])
  return (
    <section
      className="pb-16 flex justify-center gap-3 mx-auto">
      {highlightFeatures.map((e, i) => (
        <button
          style={{ opacity }}

          onClick={() => setFeature({ ...e })}
          className={` flex flex-col ${i === 9 ? 'activeFilter2 ' : 'border-border [&>.name]:text-accent'
            }
                  border-b rounded-md  shadow-sm p-3`}
          key={`features_${e.feature}`}
        >
          <div className={'flex gap-3 items-center justify-start'}>
            <e.Icon className={'fill-accent size-5 shrink-0'} />
            <strong className="name text-start">{e.feature}</strong>
          </div>
          <small className="opacity-75 hidden font-thin whitespace-pre-wrap">
            {e.desc}
          </small>
        </button>
      ))}
      {Feature ? (
        <Dialog show={OpenD} setShow={setOpenD}>
          <div>
            <div className={'flex gap-2 items-center text-accent'}>
              <Feature.Icon className={'inline'} />
              <strong>{Feature.feature}</strong>
            </div>
            <p className={'py-2'}>{Feature?.desc}</p>
          </div>
        </Dialog>
      ) : (
        <></>
      )}
    </section>
  )
}