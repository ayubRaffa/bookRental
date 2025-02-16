import resources from './resources'
import translation from '../translations/en/translation.json'

declare module "i18next" {
  interface CustomTypeOptions {
    resources: {
      translation: typeof translation
    }
  }
}