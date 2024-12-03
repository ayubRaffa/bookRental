import { FaShippingFast } from "react-icons/fa"
import { RiInfinityLine } from "react-icons/ri"
import { BiLogOut } from "react-icons/bi";
export const faq = [
  {
    q: "What happens if I don't pay my subscription fees?",
    a: "If you miss a payment, your account will be temporarily suspended until the outstanding balance is cleared. During suspension, you won’t be able to rent books or access certain features."
  },
  {
    q: "can i cancel my subscription at any time? and how",
    a: "Absolutely! You can cancel your subscription anytime, no questions asked. We aim to offer flexibility and ensure your experience is hassle- free.\
    you Just need to go to the subscription section and click “Cancel.” If you need assistance, feel free to contact our support team."
  },
  {
    q: "What happens if I don’t return a book on time?",
    a: "In case of loss or significant damage, you may be charged a replacement fee based on the book’s level (Quartz, Sapphire, Diamond)."
  },
  {
    q: "Can I cancel a rental request?",
    a: "Yes, you can cancel a rental request if your status is \"waiting\" (before the book is shipped). Once the book is out for delivery, the request cannot be canceled."
  },
  {
    q: "What if I lose or damage a book?",
    a: "In case of loss or significant damage, you may be charged a replacement fee based on the book’s level (Quartz, Sapphire, Diamond)."
  },
  {
    q: "Are there any hidden fees?",
    a: "No hidden fees. The price you see is the price you pay. Shipping is free, and there are no late fees or penalties since there are no due dates."
  },
  // {
  //   q: "How do I contact support if I have more questions?",
  //   a: "You can reach out to our support team via email at support@[yourdomain].com or through our contact form on the website. We’re here to help!"
  // },
]





const constante = "start your risk-free subscription plan"
const Switch = {
  title: "exchange-at-delivery",
  order: "exchange"//
}

export const highlightFeatures = [
  {
    Icon: FaShippingFast,
    feature: "free shipping",
    desc: "We’ve got you covered—literally! Enjoy free shipping on all your rentals, so you can focus on what matters most: diving into your next great read. No hidden fees, no surprises—just convenience delivered to your doorstep."
  },
  {
    Icon: RiInfinityLine,
    feature: "No Due Dates",
    desc: "Take your time. With no due dates, you can enjoy your books at your own pace, without the pressure of deadlines. Whether you’re a fast reader or someone who likes to savor every page, we’ve got you covered."
  },
  {
    Icon: BiLogOut,
    feature: "Cancel Anytime",
    desc: "We believe in flexibility. That’s why you can cancel your subscription anytime—no questions asked. Whether you’re traveling, taking a break, or simply need a pause, we make it easy for you to manage your subscription."
  }
]

