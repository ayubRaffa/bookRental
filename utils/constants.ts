// export const APP_INFO = {
//   name: 'Gaming X Dragon',
//   domain: 'gamingxdragon',
//   protocol: 'https://',
//   extension: '.com',
//   email: 'raffa4991@gmail.com',
//   designer: {
//     name: 'raffa',
//     email: 'raffa4991games@gmail.com',
//   },
//   slogan: 'Gaming For All',
//   version: '8.7',
// } as const


export const CACHES = {
  default: 1000 * 60 * 60 * 12, // 12 h
  lessChanging: 1000 * 60 * 60 * 24, // 1 day
  notChanging: 1000 * 60 * 60 * 24 * 4, // 4 day
  garbage: 1000 * 60,
  staleTime: 1000 * 60 * 60 * 6, // 6 h
} as const

export const LANGUAGES = [
  {
    code: 'en',
    name: 'English',
    country_code: 'en_US',
    orientation: 'ltr',
  },
  {
    code: 'fr',
    name: 'Français',
    orientation: 'ltr',
    country_code: 'fr_FR',
  },
  {
    code: 'ar',
    name: 'العربية',
    orientation: 'rtl',
    country_code: 'ar_AE',
  },
] as const

// export const TOKEN_EXPIRATION_TIME = '30'





export const baseUrls = {
  profileImageUrl: "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com",
  imageUrl: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books",
  webUrl: "https://www.goodreads.com"
} as const


export const verificationCode = {
  _length: 6, // 6 digits
  _age: 1000 * 60 * 5 // 5 min

} as const