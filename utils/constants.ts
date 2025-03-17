import { z } from "zod"
import { primaryGenres, sortBy } from "../schema/queries"
import { PLANS } from "../@types/types"
import { ar, fr, enUS } from 'date-fns/locale'

const isProduction = import.meta.env.PROD
console.log("🚀 ~ isProduction:", isProduction)
export const APP_INFO = {
  name: 'chapiterWahr',
  domain: isProduction ? 'chapiterWahr.com' : "localhost:5173",
  // protocol: 'https://',
  // extension: '.com',
  email: 'raffa4991@gmail.com',
  designer: {
    name: 'raffa',
    email: 'raffa4991games@gmail.com',
  },
  deliveryAgent: {
    name: "",
    email: "idriss4991@live.fr",
  },
  slogan: 'Gaming For All',
  version: '8.7',
} as const


export const CACHES = {
  default: 1000 * 60 * 60 * 12, // 12 h
  lessChanging: 1000 * 60 * 60 * 24, // 1 day
  notChanging: 1000 * 60 * 60 * 24 * 4, // 4 day
  garbage: 1000 * 60,
  staleTime: 1000 * 60 * 60 * 6, // 6 h
  rentals: 1000 * 60 * 60
} as const

export const LANGUAGES = [
  {
    code: 'en',
    name: 'English',
    country_code: 'en_US',
    orientation: 'ltr',
    locale: enUS
  },
  {
    code: 'fr',
    name: 'Français',
    orientation: 'ltr',
    country_code: 'fr_FR',
    locale: fr
  },
  {
    code: 'ar',
    name: 'العربية',
    orientation: 'rtl',
    country_code: 'ar_AE',
    locale: ar
  },
] as const



export const sorting: z.infer<typeof sortBy>[] = [
  "most read",
  "most reviewed",
  "rating",
  "recently added"

]


export const PrimaryGenresData: {
  id: z.infer<typeof primaryGenres>[0],
  name: string,
  guid: string,
  desc: string
}[] = [{
  id: "Fiction",
  name: "beyond reality",
  guid: "If you love exploring worlds beyond reality and letting your imagination roam freely, fiction is your realm. Ideal for those seeking epic adventures, intriguing characters, and captivating storytelling.",
  desc: "Dive into worlds beyond imagination, where every page takes you deeper into adventures, mysteries, and realms unknown. Lose yourself in tales where anything is possible"
},
{
  id: "Non-Fiction",
  name: "True Chronicles",
  guid: "Curious about real-life stories, knowledge, and personal growth? Non-fiction brings the world’s truths to your fingertips, offering insights into history, science, and inspirational lives",
  desc: "Discover the real stories that shape our world. From inspiring biographies to groundbreaking explorations, these books bring the truth to life in fascinating detail"
}
    ,
{
  id: "Crime & Mystery",
  name: "Under the Shadows",
  guid: "Are you a puzzle solver at heart? If you crave suspense, twists, and unraveling mysteries, this genre will keep you on the edge of your seat. Perfect for those drawn to the thrill of discovery",
  desc: "Step into the dark side, where secrets unravel, and mysteries beg to be solved. Perfect for those who love suspense, thrilling twists, and the thrill of the unknown"
}
    ,
{
  id: "Drama",
  name: "Heartfelt Tales",
  guid: "Love stories that touch the soul? Drama dives deep into life’s highs and lows, offering emotionally rich narratives that reflect the beauty and struggle of the human experience",
  desc: "Immerse yourself in tales of love, loss, and everything in between. These stories capture the essence of human emotion and the complexity of life’s most compelling moments"
}
    ,
{
  id: "Young-readers",
  name: "Young Explorers",
  guid: "For young explorers ready to go on fun-filled adventures! This genre sparks curiosity and imagination, making reading an exciting journey of discovery",
  desc: "Adventure is calling, young explorer! Unlock new worlds and meet heroes like you—brave, curious, and ready for anything"
}
    ,
{
  id: "Children's-literatures",
  name: "Bright Beginnings",
  guid: "Perfect for the youngest dreamers, these stories bring magic, joy, and a sense of wonder. They’re all about sparking little imaginations and opening doors to enchanted worlds",
  desc: "Where magic lives and wonder thrives! A collection of tales that enchant, inspire, and bring joy to little ones ready to explore the world of books"
}]

export const plans: PLANS[] = [
  {
    id: "basic_monthly",
    name: "basic",
    label: "story seeker",
    description: "for those exploring the joy of reading",
    monthFee: 59,
    period: "monthly",
    payPal_plan_id: "P-7RE48708XD153420FM5YDTDA",
    features: [
      "Rent up to <strong>3</strong> books per month",
      "access to most collections",
      "standard support",
      "one book at a time"
    ],
    max_books_per_month: 3,
    max_concurrent_books: 1,
    // additional_benefits: null
  },
  {
    id: "basic_yearly",
    name: "basic",
    label: "story seeker",
    description: "for those exploring the joy of reading",
    monthFee: 59,
    period: "yearly",
    payPal_plan_id: "P-5GW95530GB353650NM5YDSPI",
    features: [
      "Rent up to <strong>3</strong> books per month",
      "access to most collections",
      "standard support",
      "one book at a time"
    ],
    max_books_per_month: 3,
    max_concurrent_books: 1,
    // additional_benefits: null
  },
  {
    id: "pro_monthly",
    name: "pro",
    label: "tale traveler",
    description: "for readers journeying through various genres",
    monthFee: 69,
    payPal_plan_id: "P-9LE32094RA3834546M5YDTRY",
    period: "monthly",
    features: [
      "Rent up to <strong>5</strong> books per month",
      "access to all collections",
      "priority support",
      "one book at a time"
    ],
    max_books_per_month: 5,
    max_concurrent_books: 1,
    // additional_benefits: null
  },
  {
    id: "pro_yearly",
    name: "pro",
    label: "tale traveler",
    description: "for readers journeying through various genres",
    monthFee: 59,
    payPal_plan_id: "P-0M002936CV5198153M5YDT5Q",
    period: "yearly",
    features: [
      "Rent up to <strong>5</strong> books per month",
      "access to all collections",
      "priority support",
      "one book at a time"
    ],
    max_books_per_month: 5,
    max_concurrent_books: 1,
    // additional_benefits: null
  },
  {
    id: "",
    name: "family",
    label: "generations plan",
    description: "for book lovers of all ages under one roof",
    monthFee: 99,
    period: "monthly",
    payPal_plan_id: "fqsdf",
    features: [
      "Rent up to <strong>6</strong> books per month",
      "access to all collections",
      "premium support",
      "three books at a time"
    ],
    max_books_per_month: 6,
    max_concurrent_books: 3,
    // additional_benefits: null
  },
  {
    id: "",
    name: "family",
    label: "generations plan",
    description: "for book lovers of all ages under one roof",
    monthFee: 89,
    period: "yearly",
    payPal_plan_id: "gsfdg",
    features: [
      "Rent up to <strong>6</strong> books per month",
      "access to all collections",
      "premium support",
      "three books at a time"
    ],
    max_books_per_month: 6,
    max_concurrent_books: 3,
    // additional_benefits: null
  }
]
export const minPlanFee = 55

export const plansInfo = {
  slogans: [
    "your Reading journey, your way!",
    "more books, less hassle",
    "start your risk-free subscription plan",
    "no need to buy books, or read on a screen",
    "real books, real pages--just rent and read!",
    "paper over pixels--borrow books, embrace the experience.",
    "Own the story, not the book--rent, read, and return",
    "why buy or stare at screens? rent real books, read with ease!"
  ],
  desc: [
    "upgrade or downgrade your subscription plan effortlessly. whether you're looking for more books to dive into or prefer to keep it simple \
    we make it easy to adjust your plan to fit your lifestyle. explore new possibilities today!",
    "take control of your book rental experience. Switch between plans to match your reading habits--whether you're and occasional reader or a book enthusiast,\
    we've got the perfect plan for you. adjust anytime and keep your journey going"
  ],
}

export const baseUrls = {
  profileImageUrl: "https://i.gr-assets.com/images/S/compressed.photo.goodreads.com",
  imageUrl: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books",
  webUrl: "https://www.goodreads.com"
} as const


export const verification_code = {
  _length: 6, // 6 digits
  _age: 60 * 60 * 24 // 1 day

} as const

export const causes = {
  no_resource: "no_resource",
  not_signed_in: "not_signed_in",
  not_sign_up: "not_sign_up",
  not_subscriber: "not_subscriber",
  subscription_inactive: "subscription_inactive",
  resend_verification_mail: "resend_verification_mail",
  unverified: "unverified",
  no_address: "no_address",
  no_phone_number: "no_phone_number",
  maxBookPMReached: "max_books_per_month_reached",
  //todo frontend
  maxConcurrentBooks: "max_Concurrent_Books",
  expiredSubscription: "expired_subscription"
}