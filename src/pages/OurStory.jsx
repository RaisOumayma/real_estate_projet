import React from 'react'
import Hero from '../components/OurStory/Hero'
import Section1 from '../components/OurStory/Section1'
import Section2 from '../components/OurStory/Section2'
import Section3 from '../components/OurStory/Section3'
import Section4 from '../components/OurStory/Section4'
import Section5 from '../components/OurStory/Section5'
import NavBar2 from '../components/contact/Navbar2'
import Footer from '../components/Home/Footer'

const OurStory = () => {
  return (
    <div className="container text-center max-w-full bg-[#E4DFDC]">

      <NavBar2 />
      <Hero />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Footer/>
   
    </div>
  )
}

export default OurStory
