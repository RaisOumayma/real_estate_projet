import React from 'react'
import Section1 from '../components/InTheMedia/OurPodcast/Section1'
import SocialMediaGallery from '../components/SocialMedia/SocialMediaGallery'
import Hero from '../components/InTheMedia/OurPodcast/Hero'
import NavBar2 from '../components/contact/Navbar2'
import Footer from '../components/Home/Footer'

const OurPodcast = () => {
  return (
    <div className="container text-center max-w-full bg-[#E4DFDC]">

      <NavBar2 />
      <Hero />
      <Section1 />   
      <SocialMediaGallery />
      <Footer />
    </div>
  )
}

export default OurPodcast