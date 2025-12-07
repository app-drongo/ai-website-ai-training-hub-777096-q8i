import type { Metadata } from 'next'

import Pricing from '@/components/sections/pricing/Pricing'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Welcome to Pricing',
}

export default function PricingPage() {
  return (
    <>
      <Pricing />
    </>
  )
}
