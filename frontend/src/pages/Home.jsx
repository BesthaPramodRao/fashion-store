import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'
import MenCollection from '../components/MenCollection'
import WomenCollection from '../components/WomenCollection'

const Home = () => {
  return (
    <div>
      <Hero />
      <LatestCollection/>
      <BestSeller/>
      <MenCollection />
      <WomenCollection />
      <OurPolicy />
      <NewsletterBox/>
    </div>
  )
}

export default Home
