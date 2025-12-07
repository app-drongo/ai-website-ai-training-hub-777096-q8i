import type { Metadata } from 'next'

import Navigation from '@/components/sections/home/Navigation'
import Hero from '@/components/sections/home/Hero'
import Features from '@/components/sections/home/Features'
import Footer from '@/components/sections/home/Footer'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Welcome to Home',
}

export default function HomePage() {
  return (
    <>
      <Navigation />
      <Hero />
      <Features />
      <Footer />
    </>
  )
}
