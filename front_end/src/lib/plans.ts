

export default [
  {
    id: "basic",
    label: "story seeker",
    description: "for those exploring the joy of reading",
    fee: {
      monthly: 49,
      yearly: 39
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
    fee: {
      monthly: 79,
      yearly: 69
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
    fee: {
      monthly: 99,
      yearly: 79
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
] as plans[]


export interface plans {
  id: "basic" | "premium" | "pro",
  label: string,
  description: string,
  fee: {
    monthly: number,
    yearly: number
  },
  features: string[]
  max_books_per_month: number,
  max_concurrent_books: number,

  // additional_benefits: null

}