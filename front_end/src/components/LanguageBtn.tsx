import { changeLanguage } from "i18next"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { BiCaretLeft, BiWorld } from "react-icons/bi"
import { LANGUAGES } from "../../../utils/constants"

function LanguageBtn({ showLang }: { showLang?: boolean }) {
  const { t, i18n } = useTranslation()
  const [LangCode, setLangCode] = useState(i18n.language)
  console.log("🚀 ~ LanguageBtn ~ i18n.language:", i18n.language)
  useEffect(() => {
    void changeLanguage(LangCode)
  }, [LangCode])


  return (
    <div className="py-2	[&_.absolute]:hover:scale-y-100	[&_.BiCaretLeft]:hover:-rotate-90">
      <div className="bg-secondary relative rounded-lg">
        <button type="button" className="relative flex items-center justify-center gap-2">
          <BiWorld />
          {/* {LANGUAGES.find((e) => e.code === LangCode)?.icon} */}
          <span className="text-[.8em] py-1 ">{LANGUAGES.find((e) => e.code === LangCode)?.name || 'english'}</span>
          <BiCaretLeft className="BiCaretLeft" />
        </button>
        <div
          className={`top-full ${document.body.dir === 'ltr' ? 'right-0' : 'left-0'} rounded bg-background absolute z-10 pt-2 overflow-hidden origin-top scale-y-0`}
        >
          <div className="px-4 rounded-2xl bg-text text-zinc-600 ">
            <small className=" opacity-60 text-accent py-3 inline-block">{t('languages')}</small>
            {LANGUAGES.map((e) => (
              <button
                type="button"
                onClick={() => { setLangCode(e.code) }}
                key={e.code}
                className="hover:scale-110 py-1.5 hover:text-black font-semibold"
                style={e.code === LangCode ? { opacity: 0.6, pointerEvents: 'none' } : {}}
              >
                <span className="font-base font-bold">{e.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LanguageBtn
