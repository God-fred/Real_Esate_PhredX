import React from 'react'
import HomePage from '../component/HomePage'
import FindProps from '../component/FindProps'
import WhyWork from '../component/whyWork'
import FeaturedProps from '../component/featuredProps'
import SecHomePage from '../component/SecHomepage'
import WeUse from '../component/WeUse'
import Customers from '../component/Customers'
import Download from '../component/downlaod'
import Articles from '../component/Articles'

export default function Homme() {
  return (
    <div>
  
        <HomePage/> 
        <FindProps/>
         <WhyWork/>
          <FeaturedProps/>
          <SecHomePage/>
          <WeUse/>
          <Customers/>
          <Download/>
         <Articles/>

    </div>
  )
}
