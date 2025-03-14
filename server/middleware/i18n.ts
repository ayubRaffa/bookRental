import { defineI18nMiddleware } from "@intlify/hono"
import ar from "./locales/translations/ar"
import fr from "./locales/translations/fr"
import type { Context } from 'hono'

// import context from "../context"
// import fr from './middleware/locales/translations/fr'
// import ar from './middleware/locales/translations/fr'


const localeDetector = (ctx: Context): string => {
  try {
    const c = ctx.req.header("cookie")!.match(/i18next=[^;]*/)![0].slice(8)
    // console.log("🚀 ~ localeDetector ~ c:", c)
    return c
  } catch (err) {
    console.log("🚀 ~ localeDetector ~ err:", err)
    return "en"
  }
}

const i18nMiddleware = defineI18nMiddleware({
  locale: localeDetector,
  messages: { ar, fr },
})
export default i18nMiddleware
// export { handle ,i18next}
