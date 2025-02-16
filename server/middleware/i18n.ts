import i18next from 'i18next';
/* //! */// @ts-ignore
import middleWare, { handle } from 'i18next-http-middleware';
import backend from 'i18next-fs-backend';

i18next.use(backend).use(middleWare.LanguageDetector).init({
  supportedLngs: ['ar', 'en', 'fr'],
  backend: { loadPath: './locales/translations/{{lng}}.json' },
  detection: {
    order: ['querystring', 'cookie', 'header'],
    lookupQuerystring: 'lng',
    lookupSession: 'lng',
    lookupPath: 'lng',
  },
})


export default i18next
// export { handle ,i18next}
