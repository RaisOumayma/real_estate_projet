import React from 'react'
import NavBar from './NavBar'


const HeroH = () => {
  return (
 
    <div className="relative w-full h-screen overflow-hidden">
        {/* Video Background */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="/vv.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
    <div className="relative z-10">
      <NavBar/>
      {/* hero section */}
    <div className="flex flex-col items-center justify-center h-screen text-[#281506] text-center px-4">
     <img src="/bg1.png" alt="" />
     <div>
     </div>
   
    </div>
    
    </div>

    </div>
    
  )
}

export default HeroH
