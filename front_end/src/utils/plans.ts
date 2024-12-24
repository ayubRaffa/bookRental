

export const plans: plans[] = [
  {
    id: "basic",
    label: "story seeker",
    description: "for those exploring the joy of reading",
    periods: {
      monthly: {
        period: "MONTH",
        plan_id: "P-0GW95993UR4227408M5TTLZI",
        monthFee: 69
      },
      yearly: {
        period: "YEAR",
        plan_id: "P-0GW95993UR4227408M5TTLZI",
        monthFee: 59
      },
    },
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
    id: "pro",
    label: "tale traveler",
    description: "for readers journeying through various genres",
    periods: {
      monthly: {
        period: "MONTH",
        plan_id: "P-0GW95993UR4227408M5TTLZI",
        monthFee: 79
      },
      yearly: {
        period: "YEAR",
        plan_id: "",
        monthFee: 69
      },
    },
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
    id: "family",
    label: "generations plan",
    description: "for book lovers of all ages under one roof",
    periods: {
      monthly: {
        period: "MONTH",
        plan_id: "",
        monthFee: 99
      },
      yearly: {
        period: "YEAR",
        plan_id: "",
        monthFee: 89
      },
    },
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

export const plansInfo = {
  plans: {
    header: "subscription plans",
    slogans: [
      "books delivered, dreams unlocked",
      "discover, read, repeat - join now",
      "more books, less hassle",
      "unlimited stories, one simple subscription"
    ],
    desc: [
      "Discover the joy of reading with flexible plans tailored to your pace. Enjoy a world of stories delivered to your door—subscribe today and start your next adventure!",
      "Discover endless adventures, knowledge, and inspiration with our book rental plans. Choose a subscription that fits your reading habits and enjoy access to a wide selection of books delivered right to your doorstep. From casual readers to avid book lovers, there’s a plan for everyone. Join now and start your journey through the pages of your next favorite story!"
    ],
  }
}

export interface plans {
  id: "basic" | "family" | "pro",
  label: string,
  description: string,
  periods: {
    monthly: {
      period: "MONTH",
      plan_id: string,
      monthFee: number
    },
    yearly: {
      period: "YEAR",
      plan_id: string,
      monthFee: number
    },
  },
  features: string[]
  max_books_per_month: number,
  max_concurrent_books: number,

  // additional_benefits: null

}