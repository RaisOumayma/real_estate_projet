import React from 'react'
import PressCardList from '../../Presse/PressCardList'

const Section1 = () => {
  return (
<div className="flex flex-col w-full px-4 py-12 bg-[#E4DFDC]">
  {/* Titre centré */}
  <div className="w-full flex flex-col items-start">
    <h1 className="cutom-taille-2 font-cormorant mb-12 mx-8 ">IN THE PRESS</h1>
  </div>

  {/* Carte alignée à gauche */}
  <div className="w-full flex flex-col items-start  max-w-full mx-19 mb-12">
    <PressCardList />
  </div>
</div>
  )
}

export default Section1