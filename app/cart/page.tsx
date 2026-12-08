import CartPage from '@/pages/CartPage'
import type { Metadata } from 'next';


export const metadata: Metadata = {
  title: "Shopping Cart | Samaran Foods",

  description: "View your shopping cart at Samaran Foods.",

  robots: {
    index: false,
    follow: false,
  },
};

export default function page() {
  return (
    <CartPage/>
  )
}
